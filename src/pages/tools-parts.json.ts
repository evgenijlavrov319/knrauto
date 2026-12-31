import type { APIRoute } from 'astro';
import { ALL_MODELS } from '../data/registry';

export const GET: APIRoute = () => {
  const payload: Record<string, unknown> = {};

  for (const car of ALL_MODELS) {
    payload[car.id] = {
      n: `${car.brand.name} ${car.name}`,
      u: `/${car.brand.slug}/${car.slug}/`,
      c: car.consumables.map((c) => ({
        id: c.id,
        cat: c.category,
        n: c.name,
        sku: c.oemNumber,
        op: c.approxOemPriceRub,
        a: c.analogs.map((a) => ({
          b: a.brand,
          s: a.partNumber,
          t: a.tier,
          p: a.approxPriceRub,
        })),
      })),
      f: car.fluids.map((f) => ({
        id: f.id,
        n: f.name,
        v: f.volumeL,
        vis: f.viscosity,
        p: f.approxPriceRub,
        rec: f.recommendedProducts?.[0]
          ? {
              b: f.recommendedProducts[0].brand,
              n: f.recommendedProducts[0].name,
              s: f.recommendedProducts[0].sku,
              p: f.recommendedProducts[0].approxPriceRub,
            }
          : null,
      })),
      m: car.maintenance.map((m) => ({
        code: m.code,
        km: m.mileageKm,
        t: m.title,
        dw: m.estimatedDealerWorkRub,
        iw: m.estimatedIndependentWorkRub,
        cIds: m.tasks
          .filter((t) => t.action === 'replace' && t.consumableId)
          .map((t) => t.consumableId),
        fIds: m.tasks
          .filter((t) => t.action === 'replace' && t.fluidId)
          .map((t) => t.fluidId),
      })),
    };
  }

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
