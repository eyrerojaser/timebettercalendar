// Trae un calendario .ics desde su enlace (Google, Apple, Outlook, Samsung…).
// El navegador no puede leerlo directo (CORS), así que lo pide este servidor.
// Solo acepta enlaces https públicos, sin direcciones IP ni nombres internos.

const MAX = 3_000_000;
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export function okHost(u) {
  if (u.protocol !== 'https:' || u.username || u.password) return false;
  const h = u.hostname.toLowerCase();
  if (!h.includes('.') || /^[\d.]+$/.test(h) || h.includes(':') || h.startsWith('[')) return false;
  if (/(^|\.)(local|localhost|internal|lan|home|corp|intranet)$/.test(h)) return false;
  if (u.port && u.port !== '443') return false;
  return true;
}

export async function handle(req, fetcher = fetch) {
  const url = new URL(req.url);
  if (url.searchParams.has('ping')) return json({ ok: true, v: 1 });
  let target = (url.searchParams.get('u') || '').trim().replace(/^webcal:/i, 'https:');
  let u; try { u = new URL(target); } catch { return json({ error: 'bad_url' }, 400); }
  for (let hop = 0; hop < 4; hop++) {
    if (!okHost(u)) return json({ error: 'bad_url' }, 400);
    let r;
    try { r = await fetcher(u.href, { redirect: 'manual', headers: { accept: 'text/calendar, text/plain, */*', 'user-agent': 'TIME-Calendar/1' }, signal: AbortSignal.timeout(15000) }); }
    catch { return json({ error: 'unreachable' }, 502); }
    if ([301, 302, 303, 307, 308].includes(r.status)) {
      const loc = r.headers.get('location'); if (!loc) return json({ error: 'bad_redirect' }, 502);
      try { u = new URL(loc, u); } catch { return json({ error: 'bad_redirect' }, 502); }
      continue;
    }
    if (!r.ok) return json({ error: 'http_' + r.status }, 502);
    const text = await r.text();
    if (text.length > MAX) return json({ error: 'too_large' }, 413);
    if (!/BEGIN:VCALENDAR/i.test(text)) return json({ error: 'not_calendar' }, 422);
    return new Response(text, { status: 200, headers: { 'content-type': 'text/calendar; charset=utf-8', 'cache-control': 'no-store' } });
  }
  return json({ error: 'too_many_redirects' }, 502);
}
