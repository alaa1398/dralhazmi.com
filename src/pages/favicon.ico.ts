import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';

// Serves the brand favicon at /favicon.ico, the path browsers and crawlers ask for by default.
export const GET: APIRoute = async () =>
  new Response(await readFile('src/assets/brand/favicon.ico'), { headers: { 'Content-Type': 'image/x-icon' } });
