import havalJolionRaw from './models/haval-jolion.json';
import havalF7Raw from './models/haval-f7.json';
import havalDargoRaw from './models/haval-dargo.json';
import geelyCoolrayRaw from './models/geely-coolray.json';
import geelyMonjaroRaw from './models/geely-monjaro.json';
import geelyAtlasRaw from './models/geely-atlas.json';
import cheryTiggo4ProRaw from './models/chery-tiggo-4-pro.json';
import cheryTiggo7ProMaxRaw from './models/chery-tiggo-7-pro-max.json';
import cheryTiggo8ProMaxRaw from './models/chery-tiggo-8-pro-max.json';
import omodaC5Raw from './models/omoda-c5.json';
import changanUniKRaw from './models/changan-uni-k.json';
import changanCs55PlusRaw from './models/changan-cs55-plus.json';
import exeedTxlRaw from './models/exeed-txl.json';
import tank300Raw from './models/tank-300.json';
import lixiangL7Raw from './models/lixiang-l7.json';
import havalM6Raw from './models/haval-m6.json';
import jetourDashingRaw from './models/jetour-dashing.json';
import cheryArrizo8Raw from './models/chery-arrizo-8.json';
import lixiangL9Raw from './models/lixiang-l9.json';
import zeekr001Raw from './models/zeekr-001.json';
import voyahFreeRaw from './models/voyah-free.json';
import tank500Raw from './models/tank-500.json';
import exeedVxRaw from './models/exeed-vx.json';
import geelyTugellaRaw from './models/geely-tugella.json';
import changanUniTRaw from './models/changan-uni-t.json';
import exeedRxRaw from './models/exeed-rx.json';
import jetourT2Raw from './models/jetour-t2.json';
import geelyPrefaceRaw from './models/geely-preface.json';
import jaecooJ7Raw from './models/jaecoo-j7.json';
import gacGs8Raw from './models/gac-gs8.json';
import type { CarModelData, RoadmapModel, SearchIndexItem } from '../types/car';

export const ALL_MODELS: CarModelData[] = [
  havalJolionRaw as CarModelData,
  havalF7Raw as CarModelData,
  havalDargoRaw as CarModelData,
  geelyCoolrayRaw as CarModelData,
  geelyMonjaroRaw as CarModelData,
  geelyAtlasRaw as CarModelData,
  cheryTiggo4ProRaw as CarModelData,
  cheryTiggo7ProMaxRaw as CarModelData,
  cheryTiggo8ProMaxRaw as CarModelData,
  omodaC5Raw as CarModelData,
  changanUniKRaw as CarModelData,
  changanCs55PlusRaw as CarModelData,
  exeedTxlRaw as CarModelData,
  tank300Raw as CarModelData,
  lixiangL7Raw as CarModelData,
  havalM6Raw as CarModelData,
  jetourDashingRaw as CarModelData,
  cheryArrizo8Raw as CarModelData,
  lixiangL9Raw as CarModelData,
  zeekr001Raw as CarModelData,
  voyahFreeRaw as CarModelData,
  tank500Raw as CarModelData,
  exeedVxRaw as CarModelData,
  geelyTugellaRaw as CarModelData,
  changanUniTRaw as CarModelData,
  exeedRxRaw as CarModelData,
  jetourT2Raw as CarModelData,
  geelyPrefaceRaw as CarModelData,
  jaecooJ7Raw as CarModelData,
  gacGs8Raw as CarModelData,
];

export const MVP_ROADMAP: RoadmapModel[] = [
  { brandSlug: 'haval', brandName: 'Haval', modelSlug: 'jolion', modelName: 'Jolion', years: '2021–2026', rank: 1, ready: true },
  { brandSlug: 'haval', brandName: 'Haval', modelSlug: 'f7', modelName: 'F7', years: '2019–2026', rank: 2, ready: true },
  { brandSlug: 'haval', brandName: 'Haval', modelSlug: 'dargo', modelName: 'Dargo', years: '2022–2026', rank: 3, ready: true },
  { brandSlug: 'geely', brandName: 'Geely', modelSlug: 'coolray', modelName: 'Coolray', years: '2020–2026', rank: 4, ready: true },
  { brandSlug: 'geely', brandName: 'Geely', modelSlug: 'monjaro', modelName: 'Monjaro', years: '2022–2026', rank: 5, ready: true },
  { brandSlug: 'geely', brandName: 'Geely', modelSlug: 'atlas', modelName: 'Atlas', years: '2018–2026', rank: 6, ready: true },
  { brandSlug: 'chery', brandName: 'Chery', modelSlug: 'tiggo-4-pro', modelName: 'Tiggo 4 Pro', years: '2022–2026', rank: 7, ready: true },
  { brandSlug: 'chery', brandName: 'Chery', modelSlug: 'tiggo-7-pro-max', modelName: 'Tiggo 7 Pro Max', years: '2023–2026', rank: 8, ready: true },
  { brandSlug: 'chery', brandName: 'Chery', modelSlug: 'tiggo-8-pro-max', modelName: 'Tiggo 8 Pro Max', years: '2022–2026', rank: 9, ready: true },
  { brandSlug: 'omoda', brandName: 'Omoda', modelSlug: 'c5', modelName: 'C5', years: '2022–2026', rank: 10, ready: true },
  { brandSlug: 'changan', brandName: 'Changan', modelSlug: 'uni-k', modelName: 'Uni-K', years: '2022–2026', rank: 11, ready: true },
  { brandSlug: 'changan', brandName: 'Changan', modelSlug: 'cs55-plus', modelName: 'CS55 Plus', years: '2022–2026', rank: 12, ready: true },
  { brandSlug: 'exeed', brandName: 'Exeed', modelSlug: 'txl', modelName: 'TXL', years: '2021–2026', rank: 13, ready: true },
  { brandSlug: 'tank', brandName: 'Tank', modelSlug: '300', modelName: '300', years: '2023–2026', rank: 14, ready: true },
  { brandSlug: 'lixiang', brandName: 'LiXiang', modelSlug: 'l7', modelName: 'L7', years: '2023–2026', rank: 15, ready: true },
  { brandSlug: 'haval', brandName: 'Haval', modelSlug: 'm6', modelName: 'M6', years: '2023–2026', rank: 16, ready: true },
  { brandSlug: 'jetour', brandName: 'Jetour', modelSlug: 'dashing', modelName: 'Dashing', years: '2023–2026', rank: 17, ready: true },
  { brandSlug: 'chery', brandName: 'Chery', modelSlug: 'arrizo-8', modelName: 'Arrizo 8', years: '2023–2026', rank: 18, ready: true },
  { brandSlug: 'lixiang', brandName: 'LiXiang', modelSlug: 'l9', modelName: 'L9', years: '2022–2026', rank: 19, ready: true },
  { brandSlug: 'zeekr', brandName: 'Zeekr', modelSlug: '001', modelName: '001', years: '2022–2026', rank: 20, ready: true },
  { brandSlug: 'voyah', brandName: 'Voyah', modelSlug: 'free', modelName: 'Free', years: '2022–2026', rank: 21, ready: true },
  { brandSlug: 'tank', brandName: 'Tank', modelSlug: '500', modelName: '500', years: '2023–2026', rank: 22, ready: true },
  { brandSlug: 'exeed', brandName: 'Exeed', modelSlug: 'vx', modelName: 'VX', years: '2021–2026', rank: 23, ready: true },
  { brandSlug: 'geely', brandName: 'Geely', modelSlug: 'tugella', modelName: 'Tugella', years: '2020–2026', rank: 24, ready: true },
  { brandSlug: 'changan', brandName: 'Changan', modelSlug: 'uni-t', modelName: 'Uni-T', years: '2022–2026', rank: 25, ready: true },
  { brandSlug: 'exeed', brandName: 'Exeed', modelSlug: 'rx', modelName: 'RX', years: '2023–2026', rank: 26, ready: true },
  { brandSlug: 'jetour', brandName: 'Jetour', modelSlug: 't2', modelName: 'T2', years: '2024–2026', rank: 27, ready: true },
  { brandSlug: 'geely', brandName: 'Geely', modelSlug: 'preface', modelName: 'Preface', years: '2024–2026', rank: 28, ready: true },
  { brandSlug: 'jaecoo', brandName: 'Jaecoo', modelSlug: 'j7', modelName: 'J7', years: '2023–2026', rank: 29, ready: true },
  { brandSlug: 'gac', brandName: 'GAC', modelSlug: 'gs8', modelName: 'GS8', years: '2023–2026', rank: 30, ready: true },
];

export function getModelBySlugs(brandSlug: string, modelSlug: string): CarModelData | undefined {
  return ALL_MODELS.find((m) => m.brand.slug === brandSlug && m.slug === modelSlug);
}

export function getUniqueBrands(): { slug: string; name: string; readyModels: RoadmapModel[]; allModels: RoadmapModel[] }[] {
  const map = new Map<string, { slug: string; name: string; readyModels: RoadmapModel[]; allModels: RoadmapModel[] }>();
  for (const item of MVP_ROADMAP) {
    let entry = map.get(item.brandSlug);
    if (!entry) {
      entry = { slug: item.brandSlug, name: item.brandName, readyModels: [], allModels: [] };
      map.set(item.brandSlug, entry);
    }
    entry.allModels.push(item);
    if (item.ready) entry.readyModels.push(item);
  }
  return Array.from(map.values());
}

export function getSearchIndex(): SearchIndexItem[] {
  const items: SearchIndexItem[] = [];

  for (const m of ALL_MODELS) {
    const baseUrl = `/${m.brand.slug}/${m.slug}/`;
    items.push({
      type: 'model',
      code: `${m.brand.name} ${m.name}`,
      title: `${m.brand.name} ${m.name} (${m.years})`,
      subtitle: `${m.generation} • ${m.engines.map((e) => e.code).join(', ')}`,
      url: baseUrl,
      brandName: m.brand.name,
      modelName: m.name,
    });

    for (const c of m.consumables) {
      items.push({
        type: 'part',
        code: c.oemNumber,
        title: c.name,
        subtitle: `OEM ${c.oemBrand} • ~${c.approxOemPriceRub.toLocaleString('ru-RU')} ₽`,
        url: `${baseUrl}rashodniki/#${c.id}`,
        brandName: m.brand.name,
        modelName: m.name,
      });

      for (const a of c.analogs) {
        items.push({
          type: 'analog',
          code: a.partNumber,
          title: `${a.brand} — аналог (${c.name})`,
          subtitle: `Замена для OEM ${c.oemNumber} • ~${a.approxPriceRub.toLocaleString('ru-RU')} ₽`,
          url: `${baseUrl}rashodniki/#${c.id}`,
          brandName: m.brand.name,
          modelName: m.name,
        });
      }
    }

    for (const fl of m.fluids) {
      items.push({
        type: 'part',
        code: fl.viscosity || fl.system,
        title: `${fl.name} (${fl.volumeL})`,
        subtitle: `${fl.specifications.join(', ')} • ~${fl.approxPriceRub.toLocaleString('ru-RU')} ₽`,
        url: `${baseUrl}maslo/#${fl.id}`,
        brandName: m.brand.name,
        modelName: m.name,
      });
      if (fl.recommendedProducts) {
        for (const p of fl.recommendedProducts) {
          items.push({
            type: 'analog',
            code: p.sku,
            title: `${p.brand} ${p.name}`,
            subtitle: `${fl.name} • ~${p.approxPriceRub.toLocaleString('ru-RU')} ₽`,
            url: `${baseUrl}maslo/#${fl.id}`,
            brandName: m.brand.name,
            modelName: m.name,
          });
        }
      }
    }

    for (const err of m.errorCodes) {
      items.push({
        type: 'error',
        code: err.code,
        title: err.title,
        subtitle: `Ошибка OBD-II • ${err.system}`,
        url: `${baseUrl}oshibki/#${err.code.toLowerCase()}`,
        brandName: m.brand.name,
        modelName: m.name,
      });
    }

    for (const box of m.fuseBoxes) {
      for (const f of box.fuses) {
        items.push({
          type: 'fuse',
          code: `${f.slot} (${f.amperage})`,
          title: f.consumer,
          subtitle: f.symptom ? `${box.name} • ${f.symptom}` : box.name,
          url: `${baseUrl}predohraniteli/#${box.id}`,
          brandName: m.brand.name,
          modelName: m.name,
        });
      }
    }
    if (m.wheelsAndBattery) {
      items.push({
        type: 'part',
        code: m.wheelsAndBattery.boltPattern,
        title: `Шины, диски и АКБ (${m.wheelsAndBattery.sizes.map((s) => s.tire).join(', ')})`,
        subtitle: `ЦО ${m.wheelsAndBattery.centerBoreMm} · Момент ${m.wheelsAndBattery.wheelTorqueNm}`,
        url: `${baseUrl}shiny/`,
        brandName: m.brand.name,
        modelName: m.name,
      });
      for (const b of m.wheelsAndBattery.battery.analogs) {
        items.push({
          type: 'analog',
          code: b.sku,
          title: `АКБ ${b.brand} ${b.model}`,
          subtitle: `Аккумулятор · ~${b.approxPriceRub.toLocaleString('ru-RU')} ₽`,
          url: `${baseUrl}shiny/#battery`,
          brandName: m.brand.name,
          modelName: m.name,
        });
      }
    }
  }

  return items;
}
