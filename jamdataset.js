(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="SELECT formatDateTime(periode_report,'%Y%m%d') periode,concat(formatDateTime(batch_end_time,'%H'),'.',formatDateTime(batch_end_time,'%i')) jam_tarikan FROM olap_db.periode_report_hist WHERE periode_report>='2026-09-01' GROUP BY periode,jam_tarikan";
let r=await fetch('/api/v1/dataset/',{method:'POST',headers:H,body:JSON.stringify({database:1,schema:'olap_db',table_name:'qc_jam_options',sql:sql,owners:[15]})});
let j=await r.json();console.log('JAMDATASET',r.status,JSON.stringify(j).slice(0,300));
let id=j.id||(j.result&&j.result.id);if(!id)return;
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let md=JSON.parse(d.json_metadata);
let f=md.native_filter_configuration[1];
f.targets=[{datasetId:id,column:{name:'jam_tarikan'}}];
f.chartsInScope=[529,528,527];
let css=d.css+'\n/*BANNER-INTEGRATED6*/#chart-id-529 tbody td *{color:#fff!important;font-size:13px!important;opacity:1!important;visibility:visible!important}';
let rd=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({json_metadata:JSON.stringify(md),css:css})});
console.log('JAMTARGET',rd.status,id);
})();
