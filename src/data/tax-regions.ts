export interface TaxRegion {
  id: string;
  name: string;
  /** RUB per hp for each bracket: <=100, 101-125, 126-150, 151-175, 176-200, 201-225, 226-250, >250 */
  rates: [number, number, number, number, number, number, number, number];
  evExemptionNote?: string;
}

export interface HybridPreset {
  id: string;
  name: string;
  powertrainType: 'hybrid' | 'ev';
  peakHp: number;
  taxPowerHp: number;
  formulaLabel: string;
  notes: string;
}

export function getTaxRateForHp(region: TaxRegion, hp: number): number {
  if (hp <= 100) return region.rates[0];
  if (hp <= 125) return region.rates[1];
  if (hp <= 150) return region.rates[2];
  if (hp <= 175) return region.rates[3];
  if (hp <= 200) return region.rates[4];
  if (hp <= 225) return region.rates[5];
  if (hp <= 250) return region.rates[6];
  return region.rates[7];
}

/**
 * Approximate baseline regional passenger-car rates (RUB / hp).
 * Always remind users to verify current regional legislation and local exemptions (e.g. EV).
 */
export const TAX_REGIONS: TaxRegion[] = [
  { id: 'moscow', name: 'Москва', rates: [15, 34, 35, 50, 75, 75, 75, 150], evExemptionNote: 'Освобождение для чистых электромобилей (BEV) при соблюдении условий закона г. Москвы № 33; гибриды облагаются налогом.' },
  { id: 'mo', name: 'Московская область', rates: [10, 34, 34, 49, 49, 72, 72, 150], evExemptionNote: 'Для электромобилей действуют региональные льготы.' },
  { id: 'spb', name: 'Санкт-Петербург', rates: [24, 35, 35, 50, 50, 75, 75, 150], evExemptionNote: 'Возможна льгота на BEV до 150 л.с. — уточняйте актуальный закон СПб.' },
  { id: 'tatarstan', name: 'Республика Татарстан', rates: [10, 35, 35, 50, 50, 75, 75, 150] },
  { id: 'krasnodar', name: 'Краснодарский край', rates: [12, 25, 25, 50, 50, 75, 75, 150] },
  { id: 'sverdlovsk', name: 'Свердловская область', rates: [10, 32, 32, 49.6, 49.6, 74.4, 74.4, 150] },
  { id: 'novosibirsk', name: 'Новосибирская область', rates: [10, 15, 15, 37.5, 37.5, 75, 75, 150] },
  { id: 'nizhny', name: 'Нижегородская область', rates: [15, 35, 35, 45, 45, 75, 75, 150] },
  { id: 'samara', name: 'Самарская область', rates: [16, 35, 35, 50, 50, 75, 75, 150] },
  { id: 'chelyabinsk', name: 'Челябинская область', rates: [7.7, 25, 25, 50, 50, 75, 75, 150] },
  { id: 'rostov', name: 'Ростовская область', rates: [12, 25, 25, 50, 50, 75, 75, 150] },
  { id: 'bashkortostan', name: 'Республика Башкортостан', rates: [25, 35, 35, 50, 50, 75, 75, 150] },
  { id: 'krasnoyarsk', name: 'Красноярский край', rates: [5, 14.5, 14.5, 29, 29, 51, 51, 102] },
  { id: 'perm', name: 'Пермский край', rates: [25, 35, 35, 50, 50, 75, 75, 150] },
];

export const HYBRID_PRESETS: HybridPreset[] = [
  {
    id: 'lixiang-l7',
    name: 'LiXiang L7 (EREV)',
    powertrainType: 'hybrid',
    peakHp: 449,
    taxPowerHp: 197,
    formulaLabel: '197 л.с. в ЭПТС (30-мин. мощность электромоторов без ДВС-генератора или суммарно по методике ФТС/НАМИ)',
    notes: 'Последовательный гибрид (EREV): в зависимости от года выпуска и сертификации ЭПТС налоговая мощность чаще всего составляет ~197 л.с. (встречаются варианты 197 / 204 / 351 л.с. — всегда сверяйте поле «Мощность» в вашем ЭПТС!).',
  },
  {
    id: 'lixiang-l9',
    name: 'LiXiang L9 (EREV)',
    powertrainType: 'hybrid',
    peakHp: 449,
    taxPowerHp: 197,
    formulaLabel: '197 л.с. в ЭПТС (типовое значение 30-мин. мощности)',
    notes: 'Как и у L7, фактическая ставка считается строго по суммарной 30-минутной мощности из ЭПТС (чаще ~197 л.с., иногда выше при учёте ДВС-генератора).',
  },
  {
    id: 'voyah-free',
    name: 'Voyah Free (EREV)',
    powertrainType: 'hybrid',
    peakHp: 490,
    taxPowerHp: 170,
    formulaLabel: '170 л.с. в ЭПТС (официальный рестайлинг / 30-мин. мощность)',
    notes: 'Официальные поставки Voyah Free (EVR/Sport) часто проходят с налоговой мощностью 170–218 л.с. (параллельный импорт может отличаться — проверьте ЭПТС).',
  },
  {
    id: 'zeekr-001',
    name: 'Zeekr 001 (EV Dual Motor)',
    powertrainType: 'ev',
    peakHp: 544,
    taxPowerHp: 211,
    formulaLabel: '211 л.с. в ЭПТС (суммарная 30-мин. мощность двух электромоторов)',
    notes: 'Чистый электромобиль: в расчёт идёт только 30-минутная длительная мощность (вместо пиковых 544 л.с.). В ряде регионов РФ (например, Москва) действует освобождение от налога для BEV.',
  },
  {
    id: 'tank-500-hi4t',
    name: 'Tank 500 Hi4-T (PHEV)',
    powertrainType: 'hybrid',
    peakHp: 408,
    taxPowerHp: 245,
    formulaLabel: 'ДВС 2.0T (245 л.с.) + 30-мин. эл. мощность (проверьте ЭПТС)',
    notes: 'Параллельный гибрид: по методике РФ мощность ДВС и 30-минутная мощность электромотора суммируются — в ЭПТС встречаются значения от 245 до 300+ л.с.',
  },
  {
    id: 'seres-m5',
    name: 'Seres / Aito M5 (EREV)',
    powertrainType: 'hybrid',
    peakHp: 496,
    taxPowerHp: 204,
    formulaLabel: '204 л.с. в ЭПТС (30-мин. мощность электромоторов)',
    notes: 'Последовательный гибрид: уточните точную цифру в разделе «Технические характеристики» вашего ЭПТС.',
  },
];
