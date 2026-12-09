(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="select periode_report, formatDateTime(batch_end_time,'%H.%i') batch, round(sumIf(ifNull(os2,0),bucket_dpd_proyeksi_2 like '01.%')/1000000) current_juta, round(sumIf(ifNull(os2,0),bucket_dpd_proyeksi_2 like '02.%')/1000000) dpd130_juta, round(sumIf(ifNull(os2,0),flag_jf='JF_BMRI' and bucket_dpd_proyeksi_2>='02.' and bucket_dpd_proyeksi_2<'05.')/1000000) bmri_kol2_juta, round(sumIf(ifNull(os2,0),bucket_dpd_proyeksi_2>='01.' and bucket_dpd_proyeksi_2<'09.')/1000000) total_juta from olap_db.periode_report_hist where periode_report in ('2026-11-30','2026-12-01','2026-12-07','2026-12-08','2026-12-09') and formatDateTime(batch_end_time,'%H.%i') in ('08.00','23.59') group by periode_report,batch_end_time order by periode_report,batch_end_time";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:100})});
console.log('JFSCALE2 status',r.status);
let j=await r.json();
for(let row of j.data||[])console.log('JFSCALE2 row',JSON.stringify(row));
if(!j.data)console.log('JFSCALE2 err',JSON.stringify(j).slice(0,700));
})();
