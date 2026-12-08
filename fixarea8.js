(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let id of[551,552]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
p.metrics=(p.metrics||[]).filter(m=>!(m&&m.label==='sort_key'));
p.metrics.push({expressionType:'SQL',sqlExpression:'max(sort_key)',label:'sort_key',hasCustomLabel:true});
p.sort_by_metric='sort_key';p.timeseries_limit_metric='sort_key';p.order_desc=false;
p.column_config=p.column_config||{};p.column_config.sort_key={customColumnName:''};
let rr=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('SORTMETRIC',id,rr.status,p.metrics.length);
}
let d=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=d.css;
for(let id of[551,552]){
css+='\n/*AREA-SKM*/#chart-id-'+id+' th:nth-child(27),#chart-id-'+id+' td:nth-child(27){display:none!important;width:0!important}';
}
let rd=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('CSS177',rd.status);
})();
