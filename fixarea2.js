(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql=await(await fetch('https://cdn.jsdelivr.net/gh/Xractz/tmp-fix529@c5f72890db702d76f14575653281c55b904d9bbb/dataset42-area.sql')).text();
let ds=(await(await fetch('/api/v1/dataset/42')).json()).result;
console.log('SQL42',sql.length,ds.sql.length);
if(sql.length!==7132||ds.sql.length!==7114)return;
let r=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});
console.log('PUT42',r.status);
})();
