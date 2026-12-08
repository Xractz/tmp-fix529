(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql=await(await fetch('https://cdn.jsdelivr.net/gh/Xractz/tmp-fix529@13b7e5820c18c389a9c55f8e7e7ac117ddb03140/dataset39-v16.sql')).text();
let ds=(await(await fetch('/api/v1/dataset/39')).json()).result;
console.log('SQLLEN',sql.length,'OLD',ds.sql.length);
if(sql.length!==6490||ds.sql.length!==6184){console.log('GUARDSTOP');return;}
let r=await fetch('/api/v1/dataset/39',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});
console.log('DATASET16',r.status);
})();
