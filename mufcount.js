(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="select count()rows,count(distinct mufnet)mufnets,max(n)maxper from(select area,branch,count(distinct mufnet)n from olap_db.periode_report_hist where periode_report=(select max(periode_report) from olap_db.periode_report_hist) group by area,branch)";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:10})});
let j=await r.json();
console.log('MUFC',r.status,JSON.stringify(j.data||j).slice(0,300));
let sql2="select area,branch,mufnet from olap_db.periode_report_hist where periode_report=(select max(periode_report) from olap_db.periode_report_hist) and branch='DENPASAR' group by area,branch,mufnet order by mufnet";
let r2=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql2,runAsync:false,select_as_cta:false,queryLimit:20})});
let j2=await r2.json();
for(let d of j2.data||[])console.log('MUFROW',d.area,d.branch,d.mufnet);
})();
