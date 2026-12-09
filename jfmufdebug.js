(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="SELECT if(flag_jf='','MUF',flag_jf) flag_jf,if(flag_jf='',0,1) flag_sort,concat(formatDateTime(batch_end_time,'%H'),'.',formatDateTime(batch_end_time,'%i')) batch,formatDateTime(batch_end_time,'%H%i') batch_sort,count() n FROM olap_db.periode_report_hist WHERE periode_report=(select max(periode_report) from olap_db.periode_report_hist) AND bucket_dpd_proyeksi_2>='01.' AND bucket_dpd_proyeksi_2<'09.' GROUP BY GROUPING SETS((flag_jf,batch,batch_sort),(batch,batch_sort)) HAVING flag_jf like 'JF_%' OR if(flag_jf='','MUF',flag_jf)='MUF' ORDER BY flag_sort,flag_jf,batch_sort";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:100})});
console.log('DEBUG status',r.status);
let j=await r.json();
console.log('DEBUG data',JSON.stringify(j.data||j).slice(0,2500));
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let md=JSON.parse(d.json_metadata||'{}');
for(let f of md.native_filter_configuration||[])console.log('FILTER2',f.name,JSON.stringify(f));
})();
