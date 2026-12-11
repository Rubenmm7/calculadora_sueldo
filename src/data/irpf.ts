export type RegionTaxId =
  | "andalucia" | "aragon" | "asturias" | "baleares" | "canarias"
  | "cantabria" | "castilla_la_mancha" | "castilla_leon" | "cataluna"
  | "comunidad_valenciana" | "extremadura" | "galicia" | "madrid"
  | "murcia" | "navarra" | "pais_vasco" | "rioja" | "ceuta" | "melilla";

export type TaxBracket = { until: number; rate: number };
export type RegionTax = {
  label: string;
  scale: TaxBracket[];
  regime: "common" | "foral";
  personalMinimum: { under65: number; from65: number; from75: number };
};

const brackets = (values: Array<[number, number]>): TaxBracket[] =>
  values.map(([until, rate]) => ({ until, rate }));

const stateScale = brackets([
  [12_450, 0.095], [20_200, 0.12], [35_200, 0.15],
  [60_000, 0.185], [300_000, 0.225], [Infinity, 0.245],
]);

const regional = (
  label: string,
  scale: Array<[number, number]>,
  personalMinimum = [5_550, 5_550 + 1_150, 5_550 + 1_150 + 1_400],
): RegionTax => ({
  label,
  scale: brackets(scale),
  regime: "common",
  personalMinimum: {
    under65: personalMinimum[0],
    from65: personalMinimum[1],
    from75: personalMinimum[2],
  },
});

export const REGIONES: Record<RegionTaxId, RegionTax> = {
  andalucia: regional("Andalucía", [[13_000, .095], [21_100, .12], [35_200, .15], [60_000, .185], [Infinity, .225]], [5_790, 6_990, 8_450]),
  aragon: regional("Aragón", [[13_072.5, .095], [21_210, .12], [36_960, .15], [52_500, .185], [60_000, .205], [80_000, .23], [90_000, .24], [130_000, .25], [Infinity, .255]]),
  asturias: regional("Asturias", [[12_450, .09], [17_707.2, .12], [33_007.2, .14], [53_407.2, .192], [70_000, .215], [90_000, .225], [175_000, .25], [Infinity, .26]], [6_105, 7_370, 8_910]),
  baleares: regional("Illes Balears", [[10_000, .09], [18_000, .1125], [30_000, .1425], [48_000, .175], [70_000, .19], [90_000, .2175], [120_000, .2275], [175_000, .2375], [Infinity, .2475]], [6_105, 7_370, 8_910]),
  canarias: regional("Canarias", [[13_748, .09], [19_422, .115], [35_924, .14], [57_566, .185], [93_268, .235], [123_745, .25], [Infinity, .26]], [5_606, 6_768, 8_182]),
  cantabria: regional("Cantabria", [[13_000, .085], [21_000, .11], [35_200, .145], [60_000, .18], [90_000, .225], [Infinity, .245]]),
  castilla_la_mancha: regional("Castilla-La Mancha", [[12_450, .095], [20_200, .12], [35_200, .15], [60_000, .185], [Infinity, .225]]),
  castilla_leon: regional("Castilla y León", [[12_450, .09], [20_200, .12], [35_200, .14], [53_407.2, .185], [Infinity, .215]]),
  cataluna: regional("Cataluña", [[12_500, .095], [22_000, .125], [33_000, .16], [53_000, .19], [90_000, .215], [120_000, .235], [175_000, .245], [Infinity, .255]]),
  comunidad_valenciana: regional("Comunitat Valenciana", [[12_000, .09], [22_000, .12], [32_000, .15], [42_000, .175], [52_000, .20], [62_000, .225], [72_000, .25], [100_000, .265], [150_000, .275], [200_000, .285], [Infinity, .295]], [6_105, 7_370, 8_910]),
  extremadura: regional("Extremadura", [[12_450, .08], [20_200, .10], [24_200, .16], [35_200, .175], [60_000, .21], [80_200, .235], [99_200, .24], [120_200, .245], [Infinity, .25]]),
  galicia: regional("Galicia", [[12_985.35, .09], [21_068.6, .1165], [35_200, .149], [60_000, .184], [Infinity, .225]], [5_789, 6_988, 8_448]),
  madrid: regional("Comunidad de Madrid", [[13_362.22, .085], [19_004.63, .107], [35_425.68, .128], [57_320.4, .174], [Infinity, .205]], [5_956.65, 7_190.91, 8_693.49]),
  murcia: regional("Región de Murcia", [[12_450, .095], [20_200, .112], [34_000, .133], [60_000, .179], [Infinity, .225]]),
  rioja: regional("La Rioja", [[12_450, .08], [20_200, .106], [35_200, .136], [40_000, .178], [50_000, .183], [60_000, .19], [120_000, .245], [Infinity, .27]]),
  ceuta: regional("Ceuta", [[12_450, .095], [20_200, .12], [35_200, .15], [60_000, .185], [Infinity, .225]]),
  melilla: regional("Melilla", [[12_450, .095], [20_200, .12], [35_200, .15], [60_000, .185], [Infinity, .225]]),
  // Navarra y País Vasco tienen haciendas forales y reglas que no equivalen
  // al esquema estatal + autonómico del régimen común. Estas tarifas son solo
  // una referencia progresiva y se acompañan de un aviso en la interfaz.
  navarra: { ...regional("Navarra (régimen foral)", [[4_458, .13], [10_030, .22], [21_175, .25], [35_663, .28], [51_266, .365], [66_869, .415], [89_159, .44], [139_310, .47], [195_034, .49], [334_344, .505], [Infinity, .52]]), regime: "foral" },
  pais_vasco: { ...regional("País Vasco (régimen foral)", [[17_720, .23], [35_440, .28], [53_160, .35], [75_910, .40], [105_130, .45], [140_130, .46], [204_270, .47], [Infinity, .49]]), regime: "foral" },
};

export const ESCALA_ESTATAL = stateScale;

export const MINIMOS_ESTATALES = {
  under65: 5_550,
  from65: 6_700,
  from75: 8_100,
};

export function calcularCuotaEscala(base: number, scale: TaxBracket[]): number {
  if (!Number.isFinite(base) || base <= 0) return 0;
  let quota = 0;
  let lower = 0;
  for (const bracket of scale) {
    const taxable = Math.max(0, Math.min(base, bracket.until) - lower);
    quota += taxable * bracket.rate;
    if (base <= bracket.until) break;
    lower = bracket.until;
  }
  return quota;
}
