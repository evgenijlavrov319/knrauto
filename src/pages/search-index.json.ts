import type { APIRoute } from 'astro';
import { ALL_MODELS, getSearchIndex } from '../data/registry';

const BRAND_SYNONYMS: Record<string, string> = {
  haval: 'хавал хавейл хавэйл',
  geely: 'джили гили',
  chery: 'чери черри',
  changan: 'чанган чангань',
  lixiang: 'лисян лиавто ли авто',
  exeed: 'эксид иксид',
  omoda: 'омода',
  jaecoo: 'джейку джаеку',
  jetour: 'джетур джетор',
  tank: 'танк тэнк',
  zeekr: 'зикр зикер',
  voyah: 'воя войя воях',
  byd: 'бид бйд',
  hongqi: 'хунцы хунци',
  gac: 'гак гас',
  baic: 'баик баек',
  kaiyi: 'каи каий',
  belgee: 'белджи',
  lifan: 'лифан',
  faw: 'фав',
  dongfeng: 'дунфэн донгфенг',
  gwm: 'грейтвол грейт вол',
  jac: 'джак',
  foton: 'фотон',
  mg: 'мг',
  evolute: 'эволют',
  avatr: 'аватр аватар',
  xiaomi: 'сяоми ксяоми',
};

export const GET: APIRoute = () => {
  const ruMap = new Map<string, string>();
  for (const m of ALL_MODELS) {
    const syn = BRAND_SYNONYMS[m.brand.slug] || '';
    const ru = `${m.brand.nameRu} ${m.nameRu}${syn ? ' ' + syn : ''}`;
    ruMap.set(`${m.brand.name} ${m.name}`, ru);
  }

  const compact = getSearchIndex().map((i) => {
    const b = `${i.brandName} ${i.modelName}`;
    const r = ruMap.get(b) || '';
    return {
      t: i.type[0],
      c: i.code,
      n: i.title,
      s: i.subtitle,
      u: i.url,
      b,
      ...(r ? { r } : {}),
    };
  });

  return new Response(JSON.stringify(compact), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
