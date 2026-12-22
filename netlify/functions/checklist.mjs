import { getStore } from '@netlify/blobs';

const EMPTY = { state: null, archive: [] };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'no-store'
    }
  });
}

export default async (req) => {
  const store = getStore({ name: 'attic-checklist', consistency: 'strong' });

  if (req.method === 'GET') {
    try {
      const raw = await store.get('data');
      return json(raw ? JSON.parse(raw) : EMPTY);
    } catch (err) {
      return json({ error: 'read failed' }, 500);
    }
  }

  if (req.method === 'POST') {
    let data;
    try {
      data = JSON.parse(await req.text());
    } catch (err) {
      return json({ error: 'invalid json' }, 400);
    }
    if (!data || typeof data !== 'object') {
      return json({ error: 'invalid payload' }, 400);
    }
    try {
      await store.set('data', JSON.stringify(data));
      return json({ ok: true });
    } catch (err) {
      return json({ error: 'write failed' }, 500);
    }
  }

  return json({ error: 'method not allowed' }, 405);
};
