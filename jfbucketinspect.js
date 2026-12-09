(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="select periode_report, formatDateTime(batch_end_time,'%H.%i') batch, bucket_dpd_proyeksi_2 bucket, round(sum(ifNull(os2,0))/1000000) amt_juta, round(sum(if(flag_jf='JF_BMRI',ifNull(os2,0),0))/1000000) bmri_juta from olap_db.periode_report_hist where (periode_report='2026-11-30' and formatDateTime(batch_end_time,'%H.%i')='08.00') or (periode_report='2026-12-09' and formatDateTime(batch_end_time,'%H.%i')='08.00') group by periode_report,batch_end_time,bucket_dpd_proyeksi_2 order by periode_report,bucket";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:100})});
console.log('JFBUCKET status',r.status);
let j=await r.json();
for(let row of j.data||[])console.log('JFBUCKET row',JSON.stringify(row));
if(!j.data)console.log('JFBUCKET err',JSON.stringify(j).slice(0,700));
})();
