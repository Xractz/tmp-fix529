(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="select periode_report, formatDateTime(batch_end_time,'%H.%i') batch, round(sum(ifNull(os2,0))/1000000) total_juta, round(sum(if(flag_jf='JF_BMRI' and bucket_dpd_proyeksi_2>='02.' and bucket_dpd_proyeksi_2<'05.',ifNull(os2,0),0))/1000000) bmri_kol2_juta, round(sum(if(bucket_dpd_proyeksi_2>='02.' and bucket_dpd_proyeksi_2<'05.',ifNull(os2,0),0))/1000000) muf_kol2_juta from olap_db.periode_report_hist where periode_report in ('2026-11-30','2026-12-08','2026-12-09') and bucket_dpd_proyeksi_2>='01.' and bucket_dpd_proyeksi_2<'09.' group by periode_report,batch_end_time order by periode_report,batch_end_time";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:100})});
console.log('JFSCALE status',r.status);
let j=await r.json();
for(let row of j.data||[])console.log('JFSCALE row',JSON.stringify(row));
if(!j.data)console.log('JFSCALE err',JSON.stringify(j).slice(0,700));
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
let s=ds.sql||'';
console.log('JFSCALE dataset40 len',s.length,'div1e6',(s.match(/1000000/g)||[]).length,'div1e7',(s.match(/10000000/g)||[]).length);
})();
