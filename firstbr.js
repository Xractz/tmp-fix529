(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="select area,min(branch)fb,count(distinct branch)n from olap_db.periode_report_hist where periode_report=(select max(periode_report) from olap_db.periode_report_hist) group by area order by area";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:100})});
let j=await r.json();
for(let d of j.data||[])console.log('FB',d.area,'|',d.fb,'|',d.n);
})();
