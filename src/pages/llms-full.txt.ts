import type { APIRoute } from 'astro';

import template from '@/content-templates/llms-full.txt?raw';
import { renderLlmsFile } from '@/lib/llms';

export const GET: APIRoute = async () =>
  new Response(await renderLlmsFile(template), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
