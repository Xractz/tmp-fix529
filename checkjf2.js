(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="select periode_report, count() n from olap_db.periode_report_hist where flag_jf='JF_BMRI' and periode_report>=20261031 and periode_report<=20261130 group by periode_report order by periode_report";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:100})});
let j=await r.json();
console.log('JF2',r.status,JSON.stringify(j).slice(0,800));
})();
