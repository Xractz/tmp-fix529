(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="select count()cnt from(select distinct area,branch,mufnet from olap_db.periode_report_hist where periode_report=(select max(periode_report) from olap_db.periode_report_hist))";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:10})});
let j=await r.json();
console.log('MUFC2',r.status,JSON.stringify(j.data||j).slice(0,300));
})();
