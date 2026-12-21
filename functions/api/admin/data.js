// 쓰기: Cloudflare Access 로 보호된 경로(/api/admin/*)에서, OWNER_EMAIL 본인일 때만 저장
export async function onRequestPut({request,env}){
  if(!env.DATA)return new Response('KV 연결(DATA)이 없어요. Pages > Settings > Bindings 확인 후 재배포',{status:500});
  if(!env.OWNER_EMAIL)return new Response('OWNER_EMAIL 환경변수가 없어요',{status:403});
  const who=(request.headers.get('Cf-Access-Authenticated-User-Email')||'').toLowerCase();
  if(!who)return new Response('Access 로그인 정보가 없어요. /api/admin* 경로가 Access로 보호되는지 확인',{status:403});
  if(who!==env.OWNER_EMAIL.toLowerCase())return new Response('로그인 이메일이 OWNER_EMAIL과 달라요',{status:403});
  const body=await request.text();
  if(body.length>24e6)return new Response('데이터가 너무 커요(25MB 제한). 사진을 줄여주세요',{status:413});
  try{JSON.parse(body)}catch{return new Response('bad json',{status:400})}
  await env.DATA.put('site',body);
  return new Response('ok');
}
