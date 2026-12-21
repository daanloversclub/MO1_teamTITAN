// 공개: 누구나 읽기만 가능
export async function onRequestGet({env}){
  const v=await env.DATA.get('site');
  return new Response(v||'null',{headers:{'content-type':'application/json','cache-control':'no-store'}});
}
