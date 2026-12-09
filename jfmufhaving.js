(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
let s=ds.sql.split("HAVING flag_jf like 'JF_%' OR flag_jf=''").join("HAVING flag_jf like 'JF_%' OR flag_jf='MUF'");
console.log('HAVING len',ds.sql.length,s.length);
let put=await fetch('/api/v1/dataset/40',{method:'PUT',headers:H,body:JSON.stringify({sql:s})});
console.log('HAVING put',put.status);
})();
