(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
async function q(name,sql){
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:100})});
let j=await r.json();
console.log(name,r.status,JSON.stringify(j.data||j).slice(0,1800));
}
await q('NO-HAVING',"SELECT flag_jf,count() n FROM olap_db.periode_report_hist WHERE periode_report=(select max(periode_report) from olap_db.periode_report_hist) GROUP BY GROUPING SETS((flag_jf),()) ORDER BY flag_jf");
await q('BATCH-ALIAS',"SELECT flag_jf,concat(formatDateTime(batch_end_time,'%H'),'.',formatDateTime(batch_end_time,'%i')) batch,count() n FROM olap_db.periode_report_hist WHERE periode_report=(select max(periode_report) from olap_db.periode_report_hist) GROUP BY GROUPING SETS((flag_jf,batch),(batch)) ORDER BY flag_jf,batch");
})();
