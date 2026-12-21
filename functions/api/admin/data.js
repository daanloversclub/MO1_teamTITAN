// 쓰기: Cloudflare Access 로 보호된 경로(/api/admin/*)에서, OWNER_EMAIL 본인일 때만 저장
export async function onRequestPut({request,env}){
  const who=(request.headers.get('Cf-Access-Authenticated-User-Email')||'').toLowerCase();
  if(!env.OWNER_EMAIL||who!==env.OWNER_EMAIL.toLowerCase())return new Response('forbidden',{status:403});
  const body=await request.text();
  if(body.length>24e6)return new Response('too large',{status:413});
  try{JSON.parse(body)}catch{return new Response('bad json',{status:400})}
  await env.DATA.put('site',body);
  return new Response('ok');
}
