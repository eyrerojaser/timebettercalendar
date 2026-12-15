import { getStore } from '@netlify/blobs';
import { track } from '../lib/stats-core.mjs';

export const config = { path: '/api/stats' };

export default async (req) => {
  if (req.method !== 'POST') return new Response(null, { status: 405 });
  try { return await track(req, getStore({ name: 'calendar-stats', consistency: 'strong' })); }
  catch (e) { return new Response(null, { status: 204 }); }       // el contador nunca debe molestar a nadie
};
