import type { APIRoute } from 'astro';
import { site } from '../data/site';
import icon192 from '../assets/brand/icon-192.png';
import icon512 from '../assets/brand/icon-512.png';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: site.name.en,
      short_name: site.brandName.en,
      start_url: '/',
      display: 'browser',
      background_color: '#ffffff',
      theme_color: '#ffffff',
      icons: [
        { src: icon192.src, sizes: '192x192', type: 'image/png' },
        { src: icon512.src, sizes: '512x512', type: 'image/png' },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
