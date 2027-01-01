import type { APIRoute } from 'astro';
import { ALL_MODELS } from '../data/registry';
import type { CarModelData } from '../types/car';

function parseDispCc(eng: CarModelData['engines'][number], pt: string): number {
  if (pt === 'ev') return 0;
  const src = `${eng.displacement} ${eng.name}`;
  const m = src.match(/(\d+(?:[.,]\d+)?)\s*(?:T|TD|л|L)?/i);
  if (!m) return 1500;
  const val = parseFloat(m[1].replace(',', '.'));
  if (!Number.isFinite(val) || val <= 0) return 1500;
  return val < 10 ? Math.round(val * 1000) : Math.round(val);
}

function calcMaintenanceCost(car: CarModelData, maxKm: number, mode: 'dealer' | 'analog'): number {
  const cMap = new Map(car.consumables.map((c) => [c.id, c]));
  const fMap = new Map(car.fluids.map((f) => [f.id, f]));
  let total = 0;

  for (const step of car.maintenance) {
    if (step.mileageKm === 0 || step.mileageKm > maxKm || step.code === 'ТО-0') continue;
    total += mode === 'dealer' ? step.estimatedDealerWorkRub : step.estimatedIndependentWorkRub;
    for (const t of step.tasks) {
      if (t.action !== 'replace') continue;
      if (t.consumableId) {
        const c = cMap.get(t.consumableId);
        if (c) {
          if (mode === 'dealer') {
            total += c.approxOemPriceRub;
          } else {
            const opt = c.analogs.find((a) => a.tier === 'optimal') || c.analogs[0];
            total += opt ? opt.approxPriceRub : c.approxOemPriceRub;
          }
        }
      } else if (t.fluidId) {
        const f = fMap.get(t.fluidId);
        if (f) {
          total += mode === 'dealer' ? Math.round(f.approxPriceRub * 1.2) : f.approxPriceRub;
        }
      }
    }
  }
  return Math.round(total);
}

export const GET: APIRoute = () => {
  const rows = ALL_MODELS.map((car) => {
    const p = car.engines[0];
    const isEv = p.powertrainType === 'ev' || p.fuel === 'Электро';
    const isHybrid = !isEv && (p.powertrainType === 'hybrid' || p.fuel === 'Гибрид');
    const isDiesel = !isEv && !isHybrid && p.fuel === 'Дизель';
    const pt = isEv ? 'ev' : isHybrid ? 'hybrid' : isDiesel ? 'diesel' : 'ice';
    const engFluid = car.fluids.find((f) => f.id === 'engine-oil' || f.system === 'Двигатель');
    const oilStr = isEv ? 'Не требуется (BEV)' : engFluid ? `${engFluid.viscosity} · ${p.oilVolumeL} л` : `${p.oilVolumeL} л`;
    const sz0 = car.wheelsAndBattery?.sizes?.[0];

    return {
      id: car.id,
      b: car.brand.name,
      bs: car.brand.slug,
      n: car.name,
      ru: `${car.brand.nameRu} ${car.nameRu}`,
      u: `/${car.brand.slug}/${car.slug}/`,
      yr: car.years,
      bt: car.bodyType,
      rk: car.popularityRank,
      pt,
      eng: p.code,
      disp: parseDispCc(p, pt),
      fuel: p.fuel,
      hp: p.powerHp,
      thp: p.taxPowerHp ?? p.powerHp,
      tr: p.transmission,
      dr: p.drive,
      oil: oilStr,
      clr: car.groundClearanceMm,
      tank: car.tankVolumeL,
      pcd: car.wheelsAndBattery?.boltPattern || '',
      cb: car.wheelsAndBattery?.centerBoreMm || '',
      et: sz0?.offsetEt || '',
      rim: sz0?.rim || '',
      tire: sz0?.tire || '',
      fast: car.wheelsAndBattery?.fasteners || '',
      trq: car.wheelsAndBattery?.wheelTorqueNm || '',
      bat: car.wheelsAndBattery?.battery?.capacityAh || '',
      to1d: calcMaintenanceCost(car, 10000, 'dealer'),
      to1a: calcMaintenanceCost(car, 10000, 'analog'),
      to3d: calcMaintenanceCost(car, 60000, 'dealer'),
      to3a: calcMaintenanceCost(car, 60000, 'analog'),
      iss: car.commonIssues.slice(0, 3).map((i) => i.title),
      ms: car.maintenance.map((m) => [m.mileageKm, m.code, m.title, m.estimatedIndependentWorkRub]),
    };
  });

  return new Response(JSON.stringify(rows), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
