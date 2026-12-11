import assert from "node:assert/strict";
import test from "node:test";
import { calcularNomina, cuotaSolidaridadMensual, reduccionRendimientosTrabajo } from "./calculoNomina.ts";
import { calcularCuotaEscala, ESCALA_ESTATAL, REGIONES } from "./irpf.ts";

const calcularMadrid = (salario, pagas = 12, extra = {}) => calcularNomina(
  salario,
  pagas,
  extra.complementos ?? 0,
  extra.horasExtras ?? 0,
  extra.comunidad ?? "madrid",
  extra.edad ?? "under65",
  extra.minimoEstatal ?? 0,
  extra.minimoAutonomico ?? 0,
  extra.otrasRentas ?? false,
  extra.temporal ?? false,
);

test("las cuotas marginales progresan sin saltos en los límites estatales", () => {
  const expected = new Map([
    [12_450, 1_182.75],
    [20_200, 2_112.75],
    [35_200, 4_362.75],
    [60_000, 8_950.75],
    [300_000, 62_950.75],
  ]);
  for (const [base, cuota] of expected) {
    assert.equal(calcularCuotaEscala(base, ESCALA_ESTATAL), cuota);
    assert.ok(calcularCuotaEscala(base + 0.01, ESCALA_ESTATAL) > cuota);
  }
});

test("la estimación base reproduce el caso manual de 30.000 EUR en Madrid", () => {
  const result = calcularMadrid(30_000, 14);
  assert.equal(result.ssAnual, 1_950);
  assert.equal(result.baseImponible, 26_050);
  assert.ok(Math.abs(result.irpfAnual - 4_598.01868) < 1e-8);
  assert.ok(Math.abs(result.netoAnual - 23_451.98132) < 1e-8);
  assert.equal(result.netoPorPaga, result.netoAnual / 14);
  assert.equal(result.netoMensual, result.netoAnual / 12);
});

test("la comunidad cambia la cuota y la escala regional aumenta de forma monotónica", () => {
  const madrid = calcularMadrid(30_000);
  const cataluna = calcularMadrid(30_000, 12, { comunidad: "cataluna" });
  assert.equal(cataluna.irpfAnual, 4_958.75);
  assert.ok(cataluna.irpfAnual > madrid.irpfAnual);
  for (const [id, region] of Object.entries(REGIONES)) {
    assert.ok(region.scale.length > 0, `${id} tiene escala`);
    for (let i = 1; i < region.scale.length; i++) {
      assert.ok(region.scale[i].until > region.scale[i - 1].until, `${id} tramos ordenados`);
      assert.ok(region.scale[i].rate >= region.scale[i - 1].rate, `${id} escala progresiva`);
    }
  }
});

test("el mínimo personal reduce cuota, y el mínimo familiar se aplica separado por territorio", () => {
  const normal = calcularMadrid(30_000);
  const mayor = calcularMadrid(30_000, 12, { edad: "from75" });
  const familia = calcularMadrid(30_000, 12, { minimoEstatal: 2_400, minimoAutonomico: 2_400 });
  assert.ok(mayor.irpfAnual < normal.irpfAnual);
  assert.ok(familia.irpfAnual < normal.irpfAnual);
  assert.equal(calcularMadrid(0).irpfAnual, 0);
  assert.deepEqual(REGIONES.baleares.personalMinimum, { under65: 6_105, from65: 7_370, from75: 8_910 });
});

test("se aplican tope de cotización, solidaridad y tipo de desempleo temporal", () => {
  assert.ok(Math.abs(cuotaSolidaridadMensual(5_101.2)) < 1e-10);
  assert.ok(cuotaSolidaridadMensual(7_651.8) > 0);
  const fijo = calcularMadrid(30_000);
  const temporal = calcularMadrid(30_000, 12, { temporal: true });
  assert.equal(temporal.ssDesempleo - fijo.ssDesempleo, 15);
  const alto = calcularMadrid(100_000);
  assert.ok(alto.ssSolidaridad > 80 && alto.ssSolidaridad < 85);
  assert.equal(alto.ssContingencias, 5_101.2 * 12 * 0.047);
});

test("la reducción por rendimientos del trabajo respeta los umbrales AEAT", () => {
  assert.equal(reduccionRendimientosTrabajo(14_852), 7_302);
  assert.ok(Math.abs(reduccionRendimientosTrabajo(17_673.52) - 2_364.34) < 1e-9);
  assert.ok(Math.abs(reduccionRendimientosTrabajo(17_673.53) - 2_364.3286) < 1e-8);
  assert.equal(reduccionRendimientosTrabajo(19_747.5), 0);
});
