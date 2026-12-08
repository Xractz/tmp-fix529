(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let id of[551,552]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
p.groupby=['area','branch_ibam'];p.sort_by_metric='area';p.timeseries_limit_metric='area';p.order_desc=false;
p.order_by_cols=[['area',true],['branch_ibam',true]];
let qc=ch.query_context?JSON.parse(ch.query_context):null;
console.log('QC',id,qc?Object.keys(qc):null,qc&&qc.queries?q=>q:'');
if(qc&&qc.queries&&qc.queries[0]){
let q=qc.queries[0];
console.log('QKEYS',id,Object.keys(q).join(','));
q.columns=['area','branch_ibam'];
q.orderby=[['area',true],['branch_ibam',true]];
q.series_limit_metric='area';
if(q.post_processing)delete q.post_processing;
}
let body={params:JSON.stringify(p)};
if(qc)body.query_context=JSON.stringify(qc);
let rr=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify(body)});
console.log('NOSORTKEY',id,rr.status);
}
let d=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=d.css;
for(let id of[551,552]){
css+='\n/*AREA-NOSK*/#chart-id-'+id+' th:nth-child(3),#chart-id-'+id+' td:nth-child(3){display:table-cell!important;width:3.416%!important}';
css+='#chart-id-'+id+' thead th:nth-child(n+3):nth-child(-n+10){background:#ffc000!important;color:#000!important}';
css+='#chart-id-'+id+' thead th:nth-child(n+11):nth-child(-n+18){background:#1f77b4!important;color:#fff!important}';
css+='#chart-id-'+id+' thead th:nth-child(n+19){background:#d9d9d9!important;color:#000!important}';
}
let rd=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('CSS177',rd.status);
})();
