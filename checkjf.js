(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="select toYYYYMMDD(periode_report) periode_report, formatDateTime(batch_end_time,'%H.%i') batch, round(sum(if(bucket_dpd_proyeksi_2>='02.' and bucket_dpd_proyeksi_2<'05.',ifNull(os2,0),0))/1000000) kol2, round(sum(if(bucket_dpd_proyeksi_2>='02.' and bucket_dpd_proyeksi_2<'03.',ifNull(os2,0),0))/1000000) b130, round(sum(if(bucket_dpd_proyeksi_2>='03.' and bucket_dpd_proyeksi_2<'04.',ifNull(os2,0),0))/1000000) b3160, round(sum(if(bucket_dpd_proyeksi_2>='04.' and bucket_dpd_proyeksi_2<'05.',ifNull(os2,0),0))/1000000) b6190 from olap_db.periode_report_hist where flag_jf='JF_BMRI' and toYYYYMMDD(periode_report) in (20261130,20261031) and bucket_dpd_proyeksi_2>='01.' and bucket_dpd_proyeksi_2<'09.' group by periode_report,batch order by periode_report desc,batch";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:100})});
let j=await r.json();
console.log('JFCHECK',r.status);
for(let row of (j.data||[]))console.log('JFROW',row.periode_report,row.batch,row.kol2,row.b130,row.b3160,row.b6190);
if(!j.data)console.log('JFERR',JSON.stringify(j).slice(0,400));
})();
