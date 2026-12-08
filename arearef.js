(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="SELECT area,countDistinct(branch)nb,groupArrayDistinct(branch)br FROM olap_db.periode_report_hist WHERE periode_report='2026-12-08' GROUP BY area ORDER BY area";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:100})});
let j=await r.json();console.log('AREAREF',r.status,JSON.stringify(j.data));
})();
