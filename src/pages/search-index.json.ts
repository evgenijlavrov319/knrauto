import type { APIRoute } from 'astro';
import { getSearchIndex } from '../data/registry';

export const GET: APIRoute = () => {
  return new Response(JSON.stringify(getSearchIndex()), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
