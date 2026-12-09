(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
async function q(name,sql){
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:100})});
let j=await r.json();
console.log(name,JSON.stringify((j.data||[]).map(x=>x.flag_jf+'/'+x.n)));
}
await q('ISNULL',"SELECT if(isNull(flag_jf),'MUF',flag_jf) flag_jf,count() n FROM olap_db.periode_report_hist WHERE periode_report=(select max(periode_report) from olap_db.periode_report_hist) GROUP BY GROUPING SETS((flag_jf),()) ORDER BY flag_jf");
await q('COALESCE',"SELECT coalesce(flag_jf,'MUF') flag_jf,count() n FROM olap_db.periode_report_hist WHERE periode_report=(select max(periode_report) from olap_db.periode_report_hist) GROUP BY GROUPING SETS((flag_jf),()) ORDER BY flag_jf");
})();
