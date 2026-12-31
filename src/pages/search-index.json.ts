import type { APIRoute } from 'astro';
import { getSearchIndex } from '../data/registry';

export const GET: APIRoute = () => {
  const compact = getSearchIndex().map((i) => ({
    t: i.type[0],
    c: i.code,
    n: i.title,
    s: i.subtitle,
    u: i.url,
    b: `${i.brandName} ${i.modelName}`,
  }));
  return new Response(JSON.stringify(compact), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
