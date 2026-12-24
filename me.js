import { isAdmin } from "./_auth.js";
export async function onRequestGet({ request, env }) { return await isAdmin(request,env) ? Response.json({ok:true,role:"admin"}) : Response.json({error:"Unauthorized"},{status:401}); }
