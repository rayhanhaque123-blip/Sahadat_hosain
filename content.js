export async function onRequestGet({ env }) {
  try {
    const { results } = await env.DB.prepare("SELECT section, value FROM content").all();
    const out = {};
    for (const row of results || []) {
      try { out[row.section] = JSON.parse(row.value); } catch {}
    }
    return Response.json(out, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return Response.json({ error: "Database not initialized. Run schema.sql and seed.sql." }, { status: 500 });
  }
}
