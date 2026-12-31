import type { APIRoute } from 'astro';
import { MVP_ROADMAP } from '../data/registry';

export const GET: APIRoute = () => {
  const list = MVP_ROADMAP.filter((m) => m.ready).map((m) => ({
    u: `/${m.brandSlug}/${m.modelSlug}/`,
    n: `${m.brandName} ${m.modelName}`,
  }));
  return new Response(JSON.stringify(list), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
