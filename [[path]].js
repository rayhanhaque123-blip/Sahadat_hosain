export async function onRequest({ request, env, params }) {
  const path=(params.path||[]).join("/");
  if(!path.startsWith("uploads/")) return new Response("Not found",{status:404});
  const obj=await env.IMAGES.get(path);
  if(!obj)return new Response("Not found",{status:404});
  const headers=new Headers();
  obj.writeHttpMetadata(headers);headers.set("etag",obj.httpEtag);headers.set("Cache-Control","public, max-age=31536000");
  return new Response(obj.body,{headers});
}
