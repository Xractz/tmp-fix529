(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql=await(await fetch('https://cdn.jsdelivr.net/gh/Xractz/tmp-fix529@499d13ca6367214b9da82167492cafa8d9c81124/dataset39-v15.sql')).text();
console.log('SQL15LEN',sql.length);
let ds=(await(await fetch('/api/v1/dataset/39')).json()).result;
console.log('OLDLEN',ds.sql.length);
if(sql.length!==6086||ds.sql.length!==6074){console.log('GUARDSTOP');return;}
let r=await fetch('/api/v1/dataset/39',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});
console.log('DATASET15',r.status);
})();
