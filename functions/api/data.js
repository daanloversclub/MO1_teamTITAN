// 공개: 누구나 읽기만 가능
export async function onRequestGet({env}){
  const v=env.DATA?await env.DATA.get('site'):null;
  return new Response(v||'null',{headers:{'content-type':'application/json','cache-control':'no-store'}});
}
