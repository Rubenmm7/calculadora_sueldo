import {
  calcularCuotaEscala,
  ESCALA_ESTATAL,
  MINIMOS_ESTATALES,
  REGIONES,
  type RegionTaxId,
} from "./irpf.ts";

export type NumeroPagas = 12 | 14;
export type EdadFiscal = "under65" | "from65" | "from75";

const BASE_MAXIMA_SS_MENSUAL_2026 = 5101.2;
export const COMPONENTES_SS = {
  desempleo: 0.0155,
  contingenciasComunes: 0.047,
  formacionProfesional: 0.001,
  mei: 0.0015,
};

export interface ResultadoNomina {
  brutoMensual: number;
  brutoAnual: number;
  complementosAnual: number;
  totalIngresoAnual: number;
  netoMensual: number;
  netoPorPaga: number;
  netoAnual: number;
  irpfAnual: number;
  irpfMensual: number;
  ssAnual: number;
  ssMensual: number;
  ssDesempleo: number;
  ssContingencias: number;
  ssFormacion: number;
  ssMei: number;
  ssHorasExtras: number;
  ssSolidaridad: number;
  tipoIrpfEfectivo: number;
  totalDeducciones: number;
  baseImponible: number;
}

export function cuotaSolidaridadMensual(baseMensual: number): number {
  const primerTramo = Math.max(0, Math.min(baseMensual, 5611.32) - BASE_MAXIMA_SS_MENSUAL_2026);
  const segundoTramo = Math.max(0, Math.min(baseMensual, 7651.8) - 5611.32);
  const tercerTramo = Math.max(0, baseMensual - 7651.8);
  return primerTramo * 0.0019 + segundoTramo * 0.0021 + tercerTramo * 0.0024;
}

export function reduccionRendimientosTrabajo(rendimientoNeto: number): number {
  if (rendimientoNeto <= 14852) return Math.min(rendimientoNeto, 7302);
  if (rendimientoNeto <= 17673.52) {
    return Math.max(0, Math.min(rendimientoNeto, 7302 - 1.75 * (rendimientoNeto - 14852)));
  }
  if (rendimientoNeto < 19747.5) {
    return Math.max(0, Math.min(rendimientoNeto, 2364.34 - 1.14 * (rendimientoNeto - 17673.52)));
  }
  return 0;
}

export function calcularNomina(
  brutoAnual: number,
  pagas: NumeroPagas,
  complementos: number,
  horasExtras: number,
  comunidad: RegionTaxId,
  edadFiscal: EdadFiscal,
  minimoEstatalAdicional: number,
  minimoAutonomicoAdicional: number,
  otrasRentasNoLaborales: boolean,
  contratoTemporal: boolean,
): ResultadoNomina {
  const region = REGIONES[comunidad];
  const brutoMensual = brutoAnual / 12;
  const totalIngresoAnual = brutoAnual + complementos;
  const baseSsMensual = Math.min(Math.max(0, totalIngresoAnual - horasExtras) / 12, BASE_MAXIMA_SS_MENSUAL_2026);
  const tasaDesempleo = contratoTemporal ? 0.016 : COMPONENTES_SS.desempleo;
  const ssDesempleo = baseSsMensual * tasaDesempleo * 12;
  const ssContingencias = baseSsMensual * COMPONENTES_SS.contingenciasComunes * 12;
  const ssFormacion = baseSsMensual * COMPONENTES_SS.formacionProfesional * 12;
  const ssMei = baseSsMensual * COMPONENTES_SS.mei * 12;
  const ssHorasExtras = Math.max(0, horasExtras) * 0.047;
  const ssSolidaridad = cuotaSolidaridadMensual(totalIngresoAnual / 12) * 12;
  const ssAnual = ssDesempleo + ssContingencias + ssFormacion + ssMei + ssHorasExtras + ssSolidaridad;
  const rendimientoNeto = Math.max(0, totalIngresoAnual - ssAnual - 2000);
  const reduccionTrabajo = otrasRentasNoLaborales ? 0 : reduccionRendimientosTrabajo(rendimientoNeto);
  const baseImponible = Math.max(0, rendimientoNeto - reduccionTrabajo);
  const minimoEstatal = Math.max(0, MINIMOS_ESTATALES[edadFiscal] + minimoEstatalAdicional);
  const minimoAutonomico = Math.max(0, region.personalMinimum[edadFiscal] + minimoAutonomicoAdicional);
  const cuotaEstatal = Math.max(
    0,
    calcularCuotaEscala(baseImponible, ESCALA_ESTATAL) -
      calcularCuotaEscala(Math.min(baseImponible, minimoEstatal), ESCALA_ESTATAL),
  );
  const cuotaAutonomica = Math.max(
    0,
    calcularCuotaEscala(baseImponible, region.scale) -
      calcularCuotaEscala(Math.min(baseImponible, minimoAutonomico), region.scale),
  );
  const irpfAnual = region.regime === "foral" ? cuotaAutonomica : cuotaEstatal + cuotaAutonomica;
  const netoAnual = totalIngresoAnual - ssAnual - irpfAnual;
  const totalDeducciones = ssAnual + irpfAnual;

  return {
    brutoMensual,
    brutoAnual,
    complementosAnual: complementos,
    totalIngresoAnual,
    netoMensual: netoAnual / 12,
    netoPorPaga: netoAnual / pagas,
    netoAnual,
    irpfAnual,
    irpfMensual: irpfAnual / 12,
    ssAnual,
    ssMensual: ssAnual / 12,
    ssDesempleo,
    ssContingencias,
    ssFormacion,
    ssMei,
    ssHorasExtras,
    ssSolidaridad,
    tipoIrpfEfectivo: totalIngresoAnual > 0 ? (irpfAnual / totalIngresoAnual) * 100 : 0,
    totalDeducciones,
    baseImponible,
  };
}
