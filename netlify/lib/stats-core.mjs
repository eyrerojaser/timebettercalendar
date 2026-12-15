// Contador de visitas propio de TIME: sin cookies, sin IP, sin datos personales.
// Solo guarda números por día: cuántas visitas a cada página, cuántas personas distintas (una vez por día
// y por aparato) y de dónde llegaron (Facebook, Instagram, Google…).

const PAGES = new Set(['app', 'comprar', 'gracias', 'afiliados']);
const SOURCES = new Set(['facebook', 'instagram', 'tiktok', 'google', 'youtube', 'pinterest', 'whatsapp', 'afiliada', 'directo', 'otros']);
const TZ = 'America/New_York';

export const dayKey = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms));

export async function track(req, store, now = Date.now()) {
  let b;
  try { const t = await req.text(); if (t.length > 400) return new Response(null, { status: 413 }); b = JSON.parse(t); } catch { return new Response(null, { status: 400 }); }
  const p = String((b && b.p) || '');
  if (!PAGES.has(p)) return new Response(null, { status: 400 });
  const key = 'd/' + dayKey(now);
  const rec = (await store.get(key, { type: 'json' })) || { p: {}, s: {}, i: 0 };
  const pg = rec.p[p] || (rec.p[p] = { v: 0, u: 0 });
  pg.v += 1;
  if (b.u) {
    pg.u += 1;
    const s = SOURCES.has(b.s) ? b.s : 'otros';
    if (p === 'comprar' || p === 'app') { rec.s[p] = rec.s[p] || {}; rec.s[p][s] = (rec.s[p][s] || 0) + 1; }
    if (p === 'app' && b.i) rec.i = (rec.i || 0) + 1;
  }
  await store.setJSON(key, rec);
  return new Response(null, { status: 204 });
}

export async function report(store, now = Date.now(), days = 60) {
  const out = [];
  for (let i = 0; i < days; i++) {
    const d = dayKey(now - i * 864e5);
    const rec = await store.get('d/' + d, { type: 'json' });
    out.push({ d, p: (rec && rec.p) || {}, s: (rec && rec.s) || {}, i: (rec && rec.i) || 0 });
  }
  return out;
}
