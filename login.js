import { makeCookie, cookieHeader } from "./_auth.js";
export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) return Response.json({ error: "Set ADMIN_PASSWORD and SESSION_SECRET in Pages secrets first." }, { status: 500 });
  let body; try { body=await request.json(); } catch { return Response.json({error:"Invalid request"},{status:400}); }
  if (body.password !== env.ADMIN_PASSWORD) return Response.json({ error: "ভুল পাসওয়ার্ড" }, { status: 401 });
  const token=await makeCookie(env);
  return new Response(JSON.stringify({ ok:true }), { headers: { "Content-Type":"application/json", "Set-Cookie":cookieHeader(token), "Cache-Control":"no-store" } });
}
