(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql=await(await fetch('https://cdn.jsdelivr.net/gh/Xractz/tmp-fix529@4f4075a2c1339f28b55ff8f7dc9011490ed5e58b/dataset42-area.sql')).text();
let ds=(await(await fetch('/api/v1/dataset/42')).json()).result;
console.log('SQL42',sql.length,ds.sql.length);
if(sql.length!==7113||ds.sql.length!==7112)return;
let r=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});
console.log('PUT42',r.status);
})();
