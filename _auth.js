const COOKIE = "cf_admin";
const enc = new TextEncoder();
function b64(bytes) { return btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_"); }
function unb64(s) { s=s.replace(/-/g,"+").replace(/_/g,"/"); while(s.length%4)s+="="; return Uint8Array.from(atob(s),c=>c.charCodeAt(0)); }
async function sign(payload, secret) {
  const key=await crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  return b64(await crypto.subtle.sign("HMAC",key,enc.encode(payload)));
}
export async function makeCookie(env) {
  const payload=b64(enc.encode(JSON.stringify({exp:Date.now()+8*60*60*1000,role:"admin"})));
  return payload+"."+await sign(payload,env.SESSION_SECRET);
}
export async function isAdmin(request,env) {
  const cookie=request.headers.get("Cookie")||"";
  const match=cookie.split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="));
  if(!match||!env.SESSION_SECRET)return false;
  const token=decodeURIComponent(match.slice(COOKIE.length+1)),parts=token.split(".");
  if(parts.length!==2)return false;
  const expected=await sign(parts[0],env.SESSION_SECRET);
  if(expected!==parts[1])return false;
  try { const p=JSON.parse(new TextDecoder().decode(unb64(parts[0])));return p.role==="admin"&&p.exp>Date.now(); } catch{return false}
}
export function cookieHeader(token) { return `${COOKIE}=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`; }
export function clearCookie() { return `${COOKIE}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`; }
