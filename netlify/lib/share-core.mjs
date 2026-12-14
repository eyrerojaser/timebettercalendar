// Compartir calendario (solo ver) en TIME.
// La dueña publica una "foto" de sus actividades. Quien tenga el código de ver puede leerla,
// pero solo quien tenga el secreto de la dueña puede cambiarla o borrarla.
// Nada de los códigos se guarda: solo su huella (SHA-256).

const MAX_BODY = 900_000;
const CODE_OK = /^[A-Z2-9]{24}$/;
const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function handle(req, store) {
  const url = new URL(req.url);
  if (url.searchParams.has('ping')) return json({ ok: true, v: 1 });

  const view = (req.headers.get('x-share-view') || '').trim();
  if (!CODE_OK.test(view)) return json({ error: 'invalid_code' }, 401);
  const key = `s/${await sha256(view)}`;

  if (req.method === 'GET') {
    const rec = await store.get(key, { type: 'json' });
    if (!rec) return json({ error: 'not_found' }, 404);
    return json({ u: rec.u, name: rec.name, color: rec.color, items: rec.items });
  }

  const own = (req.headers.get('x-share-own') || '').trim();
  if (!CODE_OK.test(own)) return json({ error: 'invalid_owner' }, 401);
  const ownHash = await sha256(own);
  const rec = await store.get(key, { type: 'json' });
  if (rec && rec.own !== ownHash) return json({ error: 'forbidden' }, 403);

  if (req.method === 'PUT') {
    const text = await req.text();
    if (text.length > MAX_BODY) return json({ error: 'too_large' }, 413);
    let b; try { b = JSON.parse(text); } catch { return json({ error: 'bad_json' }, 400); }
    if (!b || !Array.isArray(b.items)) return json({ error: 'bad_body' }, 400);
    const items = b.items.slice(0, 4000).map((i) => ({
      d: String(i.d || '').slice(0, 10), t: String(i.t || '').slice(0, 120),
      m: i.m ? String(i.m).slice(0, 5) : '', n: Number(i.n) > 0 ? Math.min(1440, Number(i.n)) : 0,
      c: i.c ? String(i.c).slice(0, 20) : ''
    })).filter((i) => /^\d{4}-\d{2}-\d{2}$/.test(i.d) && i.t);
    const out = { own: ownHash, u: Date.now(), name: String(b.name || '').slice(0, 40), color: /^#[0-9a-fA-F]{6}$/.test(b.color || '') ? b.color : '', items };
    await store.setJSON(key, out);
    return json({ ok: true, u: out.u, n: items.length });
  }

  if (req.method === 'DELETE') {
    if (rec) await store.delete(key);
    return json({ ok: true });
  }
  return json({ error: 'method_not_allowed' }, 405);
}
