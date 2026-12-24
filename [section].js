import { isAdmin } from "../_auth.js";
export async function onRequestPut({ request, env }) {
  if (!await isAdmin(request, env)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const section = decodeURIComponent(new URL(request.url).pathname.split("/").pop());
  if (!/^[a-zA-Z0-9_-]{1,60}$/.test(section)) return Response.json({ error: "Invalid section" }, { status: 400 });
  let body; try { body = await request.json(); } catch { return Response.json({ error: "Invalid JSON" }, { status: 400 }); }
  if (!("value" in body)) return Response.json({ error: "Missing value" }, { status: 400 });
  const value = JSON.stringify(body.value);
  if (value.length > 500000) return Response.json({ error: "Content too large" }, { status: 413 });
  await env.DB.prepare("INSERT INTO content(section,value,updated_at) VALUES(?,?,CURRENT_TIMESTAMP) ON CONFLICT(section) DO UPDATE SET value=excluded.value,updated_at=CURRENT_TIMESTAMP").bind(section,value).run();
  return Response.json({ ok: true, section });
}
export async function onRequestDelete({ request, env }) {
  if (!await isAdmin(request, env)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const section = decodeURIComponent(new URL(request.url).pathname.split("/").pop());
  await env.DB.prepare("DELETE FROM content WHERE section=?").bind(section).run();
  return Response.json({ ok: true, section });
}
