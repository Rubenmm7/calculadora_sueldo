"use client";

import { useId, useMemo, useState } from "react";
import { calcularNomina, COMPONENTES_SS, type EdadFiscal, type NumeroPagas } from "@/data/calculoNomina";
import { REGIONES, type RegionTaxId } from "@/data/irpf";

function formatEur(valor: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(valor);
}

function formatMiles(valor: string): string {
  if (valor === "") return "";
  return new Intl.NumberFormat("es-ES", { useGrouping: "always" }).format(Number(valor));
}

function handleFormattedNumber(value: string): string {
  const digits = value.replace(/\./g, "").replace(/\D/g, "");
  return digits.replace(/^0+(?=\d)/, "").slice(0, 9);
}

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function Tooltip({ text }: { text: string }) {
  const [show, setShow] = useState(false);
  const tooltipId = useId();

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <button
        type="button"
        aria-describedby={tooltipId}
        onFocus={() => setShow(true)}
        onBlur={() => setShow(false)}
        className="w-6 h-6 flex items-center justify-center rounded-full bg-zinc-600/50 hover:bg-zinc-600 cursor-help transition-colors"
        aria-label="Información"
      >
        <span className="text-xs font-bold text-gray-200">?</span>
      </button>
      <div
        id={tooltipId}
        role="tooltip"
        className={`absolute bottom-full left-1/2 mb-2 w-48 -translate-x-1/2 transform rounded-lg bg-zinc-900 px-3 py-2 text-xs text-white shadow-lg transition-opacity dark:bg-zinc-100 dark:text-zinc-900 z-50 ${show ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        {text}
        <div className="absolute bottom-0 left-1/2 -mb-1 h-2 w-2 -translate-x-1/2 transform rotate-45 bg-zinc-900 dark:bg-zinc-100"></div>
      </div>
    </div>

  );
}

export default function Calculadora() {
  const [brutoInput, setBrutoInput] = useState("30000");
  const [pagas, setPagas] = useState<NumeroPagas>(14);
  const [edadFiscal, setEdadFiscal] = useState<EdadFiscal>("under65");
  const [minimoEstatalAdicional, setMinimoEstatalAdicional] = useState("");
  const [minimoAutonomicoAdicional, setMinimoAutonomicoAdicional] = useState("");
  const [otrasRentasNoLaborales, setOtrasRentasNoLaborales] = useState(false);
  const [contratoTemporal, setContratoTemporal] = useState(false);
  const [bonusAnual, setBonusAnual] = useState("0");
  const [incentivos, setIncentivos] = useState("0");
  const [horasExtras, setHorasExtras] = useState("0");
  const [gratificaciones, setGratificaciones] = useState("0");
  const [comunidad, setComunidad] = useState<RegionTaxId>("madrid");

  const brutoAnual =
    brutoInput === "" ? 0 : Math.max(0, Number(brutoInput) || 0);

  const complementos =
    Math.max(0, Number(bonusAnual) || 0) +
    Math.max(0, Number(incentivos) || 0) +
    Math.max(0, Number(horasExtras) || 0) +
    Math.max(0, Number(gratificaciones) || 0);

  const importeMinimoEstatalAdicional = Math.max(0, Number(minimoEstatalAdicional) || 0);
  const importeMinimoAutonomicoAdicional = Math.max(0, Number(minimoAutonomicoAdicional) || 0);

  const resultado = useMemo(
    () => calcularNomina(
      brutoAnual,
      pagas,
      complementos,
      Math.max(0, Number(horasExtras) || 0),
      comunidad,
      edadFiscal,
      importeMinimoEstatalAdicional,
      importeMinimoAutonomicoAdicional,
      otrasRentasNoLaborales,
      contratoTemporal,
    ),
    [
      brutoAnual, pagas, complementos, horasExtras, comunidad, edadFiscal,
      importeMinimoEstatalAdicional, importeMinimoAutonomicoAdicional,
      otrasRentasNoLaborales, contratoTemporal,
    ],
  );

  const obtenerContenidoExportacion = () => {
    const region = REGIONES[comunidad];
    return `ESTIMACION DE SUELDO BRUTO A NETO
Fecha: ${new Date().toLocaleDateString("es-ES").replaceAll("/", "-")}
Territorio fiscal: ${region.label}
Pagas: ${pagas}

=== INGRESOS ===
Salario bruto anual: ${formatEur(resultado.brutoAnual)}
Complementos anuales: ${formatEur(complementos)}
Total ingresos: ${formatEur(resultado.totalIngresoAnual)}

=== DEDUCCIONES ANUALES ===
Cotizacion por contingencias comunes (4,70%): ${formatEur(resultado.ssContingencias)}
Cotizacion por desempleo: ${formatEur(resultado.ssDesempleo)}
Formacion profesional (0,10%): ${formatEur(resultado.ssFormacion)}
MEI (0,15%): ${formatEur(resultado.ssMei)}
Cotizacion adicional por horas extra (estimada): ${formatEur(resultado.ssHorasExtras)}
Cotizacion de solidaridad: ${formatEur(resultado.ssSolidaridad)}
Total Seguridad Social: ${formatEur(resultado.ssAnual)}
Base liquidable estimada: ${formatEur(resultado.baseImponible)}
IRPF anual estimado (${resultado.tipoIrpfEfectivo.toFixed(2)}% efectivo): ${formatEur(resultado.irpfAnual)}

=== NETO ESTIMADO ===
Neto mensual medio (neto anual / 12): ${formatEur(resultado.netoMensual)}
Neto medio por paga (${pagas} pagas): ${formatEur(resultado.netoPorPaga)}
Neto anual: ${formatEur(resultado.netoAnual)}

La estimacion usa escalas territoriales publicadas para IRPF 2025 y tipos/topes de cotizacion 2026. No sustituye el calculo oficial de retenciones de la AEAT ni contempla todas las deducciones, situaciones familiares, bases minimas ni particularidades forales. En Ceuta y Melilla no se calcula la posible deduccion del 60%, que depende del origen de las rentas y de los requisitos personales.`;
  };
  const exportarTXT = () => {
    const contenido = obtenerContenidoExportacion();
    const element = document.createElement("a");
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(contenido));
    element.setAttribute("download", `calculadora_sueldo_${new Date().toISOString().split("T")[0]}.txt`);
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const exportarPDF = () => {
    const contenido = obtenerContenidoExportacion();
    
    // Crear un elemento HTML invisible para imprimir
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Calculadora de Sueldo</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 20px;
            line-height: 1.6;
            color: #333;
          }
          h1 {
            color: #1f2937;
            border-bottom: 2px solid #1f2937;
            padding-bottom: 10px;
            font-size: 24px;
          }
          h2 {
            color: #374151;
            margin-top: 20px;
            font-size: 16px;
            font-weight: bold;
          }
          .section {
            margin-bottom: 20px;
            page-break-inside: avoid;
          }
          .row {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
            border-bottom: 1px solid #e5e7eb;
          }
          .row-total {
            font-weight: bold;
            background-color: #f3f4f6;
            padding: 10px 8px;
          }
          .label {
            flex: 1;
          }
          .value {
            text-align: right;
            font-weight: 500;
          }
          .meta {
            color: #6b7280;
            font-size: 12px;
            margin-top: 10px;
          }
        </style>
      </head>
      <body>
        <h1>Calculadora de Sueldo Bruto a Neto</h1>
        <div class="meta">${escapeHtml(contenido.split('\n').slice(0, 2).join('\n')).replace(/\n/g, '<br>')}</div>
        
        <div class="section">
          ${contenido
            .split('\n')
            .slice(3)
            .map(escapeHtml)
            .join('<br>')
            .replace(/=== /g, '<h2>')
            .replace(/ ===/g, '</h2>')}
        </div>
      </body>
      </html>
    `;
    
    printWindow.document.write(html);
    printWindow.document.close();
    
    // Esperar a que se cargue el contenido antes de imprimir
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  return (
    <section className="w-full rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">

      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        {/* UBICACIÓN */}
        <div className="space-y-4">
          <h2 className="text-[11px] font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-[0.18em]">
            Ubicación
          </h2>
          <label className="block space-y-2">
            <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
              Comunidad Autónoma
            </span>
            <select
              value={comunidad}
              onChange={(e) => setComunidad(e.target.value as RegionTaxId)}
              className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            >
              <option value="andalucia">Andalucía</option>
              <option value="aragon">Aragón</option>
              <option value="asturias">Asturias</option>
              <option value="baleares">Baleares</option>
              <option value="canarias">Canarias</option>
              <option value="cantabria">Cantabria</option>
              <option value="castilla_la_mancha">Castilla-La Mancha</option>
              <option value="castilla_leon">Castilla y León</option>
              <option value="cataluna">Cataluña</option>
              <option value="comunidad_valenciana">Comunidad Valenciana</option>
              <option value="extremadura">Extremadura</option>
              <option value="galicia">Galicia</option>
              <option value="madrid">Madrid</option>
              <option value="murcia">Murcia</option>
              <option value="navarra">Navarra</option>
              <option value="pais_vasco">País Vasco</option>
              <option value="rioja">La Rioja</option>
              <option value="ceuta">Ceuta</option>
              <option value="melilla">Melilla</option>
            </select>
          </label>
        </div>

        {/* INGRESOS */}
        <div className="space-y-4">
          <h2 className="text-[11px] font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-[0.18em]">
            Ingresos
          </h2>
          <label className="block space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                Salario bruto anual sin complementos
              </span>
              <Tooltip text="El sueldo anual bruto es el dinero total que recibirás antes de cualquier descuento de impuestos o seguridad social." />
            </div>
            <div className="relative">
              <input
                type="text"
                inputMode="numeric"
                value={formatMiles(brutoInput)}
                onChange={(e) => setBrutoInput(handleFormattedNumber(e.target.value))}
                aria-label="Salario bruto anual en euros"
                className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 pr-10 text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-zinc-700 dark:text-zinc-300">
                €
              </span>
            </div>
          </label>

          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-900">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-900 dark:text-zinc-100">
              Complementos Salariales
              <Tooltip text="Ingresos adicionales no incluidos en el salario base como bonus, comisiones, horas extras, etc." />
            </h3>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  Bonus Anual
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  step={100}
                  value={formatMiles(bonusAnual)}
                  onChange={(e) => setBonusAnual(handleFormattedNumber(e.target.value))}
                  className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-2 py-1 text-sm text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  Incentivos/Comisiones
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  step={100}
                  value={formatMiles(incentivos)}
                  onChange={(e) => setIncentivos(handleFormattedNumber(e.target.value))}
                  className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-2 py-1 text-sm text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  Horas Extras
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  step={100}
                  value={formatMiles(horasExtras)}
                  onChange={(e) => setHorasExtras(handleFormattedNumber(e.target.value))}
                  className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-2 py-1 text-sm text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  Gratificaciones
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  step={100}
                  value={formatMiles(gratificaciones)}
                  onChange={(e) => setGratificaciones(handleFormattedNumber(e.target.value))}
                  className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-2 py-1 text-sm text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                />
              </label>
            </div>
          </div>
        </div>

        {/* CONFIGURACIÓN */}
        <div className="space-y-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <h2 className="text-[11px] font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-[0.18em]">
            Configuración
          </h2>

          <fieldset className="space-y-2">
            <legend className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
              Número de pagas
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {([12, 14] as const).map((n) => (
                <label
                  key={n}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border px-3 py-2 text-sm font-medium transition ${
                    pagas === n
                      ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                      : "border-zinc-300 text-zinc-700 dark:border-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600"
                  }`}
                >
                  <input
                    type="radio"
                    name="pagas"
                    value={n}
                    checked={pagas === n}
                    onChange={() => setPagas(n)}
                    className="sr-only"
                  />
                  {n} pagas
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block space-y-2">
            <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
              Edad a 31 de diciembre
            </span>
            <select
              value={edadFiscal}
              onChange={(e) => setEdadFiscal(e.target.value as EdadFiscal)}
              className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            >
              <option value="under65">Menos de 65 años</option>
              <option value="from65">De 65 a 74 años</option>
              <option value="from75">75 años o más</option>
            </select>
          </label>

          <label className="block space-y-2">
            <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">Tipo de contrato</span>
            <select
              value={contratoTemporal ? "temporal" : "indefinido"}
              onChange={(e) => setContratoTemporal(e.target.value === "temporal")}
              className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            >
              <option value="indefinido">Indefinido</option>
              <option value="temporal">Temporal</option>
            </select>
          </label>

          <label className="flex min-h-[44px] items-start gap-2">
            <input
              type="checkbox"
              checked={otrasRentasNoLaborales}
              onChange={(e) => setOtrasRentasNoLaborales(e.target.checked)}
              className="mt-1 rounded border-zinc-300 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900"
            />
            <span className="text-xs leading-5 text-zinc-700 dark:text-zinc-300">
              Tengo más de 6.500 € anuales de otras rentas no exentas; esto puede impedir la reducción por rendimientos del trabajo.
            </span>
          </label>

          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-900">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-900 dark:text-zinc-100">
              Seguridad Social
              <Tooltip text="Se estiman las cotizaciones a cargo de la persona trabajadora. La cotizacion por accidentes de trabajo corresponde a la empresa y no se descuenta del sueldo neto." />
            </h3>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  Desempleo: {((contratoTemporal ? 0.016 : COMPONENTES_SS.desempleo) * 100).toFixed(2)}%
                </label>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  Contingencias Comunes: {(COMPONENTES_SS.contingenciasComunes * 100).toFixed(2)}%
                </label>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  Formación Profesional: {(COMPONENTES_SS.formacionProfesional * 100).toFixed(2)}%
                </label>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  MEI: {(COMPONENTES_SS.mei * 100).toFixed(2)}%
                </label>
              </div>
            </div>
            <p className="mt-2 text-xs text-zinc-700 dark:text-zinc-300">
              Total ordinario: {((COMPONENTES_SS.contingenciasComunes + (contratoTemporal ? 0.016 : COMPONENTES_SS.desempleo) + COMPONENTES_SS.formacionProfesional + COMPONENTES_SS.mei) * 100).toFixed(2)}%
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <label className="block space-y-2">
              <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">Minimo familiar estatal adicional (EUR)</span>
              <input type="text" inputMode="numeric" value={formatMiles(minimoEstatalAdicional)} onChange={(e) => setMinimoEstatalAdicional(handleFormattedNumber(e.target.value))} aria-label="Minimos familiares estatales adicionales" className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50" />
            </label>
            <label className="block space-y-2">
              <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">Minimo familiar autonomico adicional (EUR)</span>
              <input type="text" inputMode="numeric" value={formatMiles(minimoAutonomicoAdicional)} onChange={(e) => setMinimoAutonomicoAdicional(handleFormattedNumber(e.target.value))} aria-label="Minimos familiares autonomicos adicionales" className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50" />
            </label>
          </div>
          <p className="text-[11px] leading-5 text-zinc-600 dark:text-zinc-400">
            Introduce tu parte de los minimos por descendientes, ascendientes o discapacidad. Los valores automaticos incluyen solo el minimo del contribuyente segun edad y territorio.
          </p>
        </div>
      </form>

      {/* RESULTADOS */}
      <div className="mt-8 space-y-6 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        {/* Resumen Principal */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="min-w-0 overflow-hidden rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 p-4 dark:from-green-950 dark:to-emerald-950">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-green-700 dark:text-green-300">
              Neto mensual medio
            </p>
            <p className="overflow-x-auto whitespace-nowrap text-2xl font-bold text-green-900 dark:text-green-100">
              {formatEur(resultado.netoMensual)}
            </p>
            <p className="text-xs text-green-700 dark:text-green-300">
              El neto anual dividido entre 12
            </p>
          </div>

          <div className="min-w-0 overflow-hidden rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 p-4 dark:from-blue-950 dark:to-cyan-950">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300">
              Neto Anual
            </p>
            <p className="overflow-x-auto whitespace-nowrap text-2xl font-bold text-blue-900 dark:text-blue-100">
              {formatEur(resultado.netoAnual)}
            </p>
            <p className="text-xs text-blue-700 dark:text-blue-300">
              ({pagas} pagas)
            </p>
          </div>

          <div className="min-w-0 overflow-hidden rounded-lg bg-gradient-to-br from-violet-50 to-purple-50 p-4 dark:from-violet-950 dark:to-purple-950">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
              Neto medio por paga
            </p>
            <p className="overflow-x-auto whitespace-nowrap text-2xl font-bold text-violet-900 dark:text-violet-100">
              {formatEur(resultado.netoPorPaga)}
            </p>
            <p className="text-xs text-violet-700 dark:text-violet-300">Media simple: el importe real varía por paga</p>
          </div>
        </div>

        {/* Desglose de Ingresos */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Desglose de Ingresos
          </h3>
          <div className="space-y-2 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="flex justify-between">
              <p className="text-sm text-zinc-700 dark:text-zinc-300">Bruto base mensual</p>
              <p className="min-w-0 max-w-[60%] overflow-x-auto whitespace-nowrap text-right font-semibold text-zinc-900 dark:text-zinc-100">
                {formatEur(resultado.brutoMensual)}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="text-sm text-zinc-700 dark:text-zinc-300">Bruto base anual</p>
              <p className="min-w-0 max-w-[60%] overflow-x-auto whitespace-nowrap text-right font-semibold text-zinc-900 dark:text-zinc-100">
                {formatEur(resultado.brutoAnual)}
              </p>
            </div>
            {complementos > 0 && (
              <>
                <div className="border-t border-zinc-200 pt-2 dark:border-zinc-700"></div>
                <div className="flex justify-between">
                  <p className="text-sm text-zinc-700 dark:text-zinc-300">Complementos totales</p>
                  <p className="min-w-0 max-w-[60%] overflow-x-auto whitespace-nowrap text-right font-semibold text-zinc-900 dark:text-zinc-100">
                    {formatEur(complementos)}
                  </p>
                </div>
                {Math.max(0, Number(bonusAnual) || 0) > 0 && (
                  <div className="flex justify-between text-xs text-zinc-700 dark:text-zinc-300">
                    <span>  Bonus: {formatEur(Math.max(0, Number(bonusAnual) || 0))}</span>
                  </div>
                )}
                {Math.max(0, Number(incentivos) || 0) > 0 && (
                  <div className="flex justify-between text-xs text-zinc-700 dark:text-zinc-300">
                    <span>  Incentivos: {formatEur(Math.max(0, Number(incentivos) || 0))}</span>
                  </div>
                )}
                {Math.max(0, Number(horasExtras) || 0) > 0 && (
                  <div className="flex justify-between text-xs text-zinc-700 dark:text-zinc-300">
                    <span>  Horas Extras: {formatEur(Math.max(0, Number(horasExtras) || 0))}</span>
                  </div>
                )}
                {Math.max(0, Number(gratificaciones) || 0) > 0 && (
                  <div className="flex justify-between text-xs text-zinc-700 dark:text-zinc-300">
                    <span>  Gratificaciones: {formatEur(Math.max(0, Number(gratificaciones) || 0))}</span>
                  </div>
                )}
                <div className="border-t border-zinc-200 pt-2 dark:border-zinc-700"></div>
              </>
            )}
            <div className="flex justify-between font-bold">
              <p className="text-zinc-900 dark:text-zinc-100">Total Ingresos</p>
              <p className="min-w-0 max-w-[60%] overflow-x-auto whitespace-nowrap text-right text-zinc-900 dark:text-zinc-100">
                {formatEur(resultado.totalIngresoAnual)}
              </p>
            </div>
          </div>
        </div>

        {/* Desglose de cotizaciones */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Seguridad Social estimada</h3>
        <div className="space-y-2 rounded-lg border border-orange-200 bg-orange-50 p-4 dark:border-orange-800 dark:bg-orange-950">
          <div className="flex justify-between text-sm"><span>Contingencias comunes (4,70%)</span><span>{formatEur(resultado.ssContingencias)}</span></div>
          <div className="flex justify-between text-sm"><span>Desempleo ({contratoTemporal ? "1,60%" : "1,55%"})</span><span>{formatEur(resultado.ssDesempleo)}</span></div>
          <div className="flex justify-between text-sm"><span>Formacion profesional (0,10%)</span><span>{formatEur(resultado.ssFormacion)}</span></div>
          <div className="flex justify-between text-sm"><span>MEI (0,15%)</span><span>{formatEur(resultado.ssMei)}</span></div>
          {resultado.ssHorasExtras > 0 && <div className="flex justify-between text-sm"><span>Horas extraordinarias (estimacion 4,70%)</span><span>{formatEur(resultado.ssHorasExtras)}</span></div>}
          {resultado.ssSolidaridad > 0 && <div className="flex justify-between text-sm"><span>Cotizacion de solidaridad</span><span>{formatEur(resultado.ssSolidaridad)}</span></div>}
          <div className="flex justify-between border-t border-orange-200 pt-2 font-bold dark:border-orange-800"><span>Total anual</span><span>{formatEur(resultado.ssAnual)}</span></div>
          <p className="text-xs text-orange-800 dark:text-orange-200">Base maxima ordinaria 2026: 5.101,20 EUR/mes. No se aplica una base minima por grupo de cotizacion.</p>
          {resultado.ssHorasExtras > 0 && <p className="text-xs text-orange-800 dark:text-orange-200">Se presupone que las horas extraordinarias no son por fuerza mayor; estas tienen un tipo distinto.</p>}
        </div>
      </div>
        {/* Desglose de IRPF */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">IRPF anual estimado</h3>
          <div className="space-y-2 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-950">
            <div className="flex justify-between text-sm"><span>Tipo efectivo sobre ingresos</span><span>{resultado.tipoIrpfEfectivo.toFixed(2)}%</span></div>
            <div className="flex justify-between text-sm"><span>Cuota anual estimada</span><span>{formatEur(resultado.irpfAnual)}</span></div>
            <div className="flex justify-between text-sm"><span>Promedio mensual</span><span>{formatEur(resultado.irpfMensual)}</span></div>
            <p className="text-xs leading-5 text-red-800 dark:text-red-200">
              {REGIONES[comunidad].regime === "foral"
                ? `La tarifa foral de ${REGIONES[comunidad].label} se muestra solo como referencia y no reproduce su normativa completa.`
                : `Se aplica la escala estatal y la de ${REGIONES[comunidad].label}. La escala disponible corresponde al ejercicio 2025.`} No representa la retencion exacta de una nomina ni incluye todas las deducciones.
            </p>
            {REGIONES[comunidad].regime === "foral" && <p className="text-xs leading-5 font-semibold text-red-800 dark:text-red-200">Navarra y Pais Vasco siguen reglas forales. Esta cifra es solo una referencia progresiva y puede diferir sustancialmente del impuesto real.</p>}
            {(comunidad === "ceuta" || comunidad === "melilla") && <p className="text-xs leading-5 font-semibold text-red-800 dark:text-red-200">No se incluye la posible deduccion del 60% para rentas obtenidas en Ceuta o Melilla; depende, entre otros requisitos, del lugar donde se trabaja.</p>}
          </div>
        </div>
        {/* Resumen Final */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Resumen Final
          </h3>
          <div className="space-y-2 rounded-lg border border-zinc-300 bg-zinc-100 p-4 dark:border-zinc-600 dark:bg-zinc-800">
            <div className="flex justify-between">
              <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">Total ingresos</p>
              <p className="min-w-0 max-w-[60%] overflow-x-auto whitespace-nowrap text-right font-semibold text-zinc-900 dark:text-zinc-100">
                {formatEur(resultado.totalIngresoAnual)}
              </p>
            </div>
            <div className="flex justify-between text-red-700 dark:text-red-300">
              <p className="text-sm font-medium">− Total deducciones</p>
              <p className="min-w-0 max-w-[60%] overflow-x-auto whitespace-nowrap text-right font-semibold">
                {formatEur(resultado.totalDeducciones)}
              </p>
            </div>
            <div className="border-t-2 border-zinc-300 dark:border-zinc-600 pt-2">
              <div className="flex justify-between">
                <p className="text-base font-bold text-green-700 dark:text-green-300">
                  = Neto anual
                </p>
                <p className="min-w-0 max-w-[60%] overflow-x-auto whitespace-nowrap text-right text-base font-bold text-green-700 dark:text-green-300">
                  {formatEur(resultado.netoAnual)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Botones Exportar */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <button
            onClick={exportarTXT}
            className="min-h-[44px] min-w-[44px] rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600"
          >
            📄 Descargar TXT
          </button>
          <button
            onClick={exportarPDF}
            className="min-h-[44px] min-w-[44px] rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600"
          >
            📕 Descargar PDF
          </button>
        </div>
      </div>
    </section>
  );
}
