import { isAdmin } from "./_auth.js";
export async function onRequestPost({ request, env }) {
  if (!await isAdmin(request,env)) return Response.json({error:"Unauthorized"},{status:401});
  if (!env.IMAGES) return Response.json({error:"R2 binding IMAGES is missing"},{status:500});
  const form=await request.formData(), file=form.get("file");
  if (!file || typeof file==="string") return Response.json({error:"Select an image file"},{status:400});
  if (!file.type.startsWith("image/")) return Response.json({error:"Only image files allowed"},{status:415});
  if (file.size>8*1024*1024) return Response.json({error:"Image max size is 8 MB"},{status:413});
  const ext=(file.name.split(".").pop()||"jpg").replace(/[^a-z0-9]/gi,"").toLowerCase();
  const key=`uploads/${crypto.randomUUID()}.${ext}`;
  await env.IMAGES.put(key,file.stream(),{httpMetadata:{contentType:file.type,cacheControl:"public, max-age=31536000"}});
  return Response.json({ok:true,key,url:`/media/${key}`});
}
