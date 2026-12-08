(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql=await(await fetch('https://cdn.jsdelivr.net/gh/Xractz/tmp-fix529@3967e029b65854e9c14f4e3c803d6cfcc9ee6a29/dataset42-area.sql')).text();
let ds=(await(await fetch('/api/v1/dataset/42')).json()).result;
console.log('SQL42',sql.length,ds.sql.length);
if(sql.length!==6712||ds.sql.length!==6652)return;
let r=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});
console.log('PUT42',r.status);
let cols=ds.columns.map(x=>({id:x.id,column_name:x.column_name,verbose_name:x.verbose_name,type:x.type,expression:x.expression,description:x.description,filterable:x.filterable,groupby:x.groupby,is_dttm:x.is_dttm,python_date_format:x.python_date_format,advanced_data_type:x.advanced_data_type,extra:x.extra}));
if(!cols.some(x=>x.column_name==='sort_key'))cols.push({column_name:'sort_key',verbose_name:'sort_key',type:'STRING',filterable:false,groupby:true,is_dttm:false});
let rc=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({columns:cols})});
console.log('COLS42',rc.status,(await rc.text()).slice(0,200));
for(let id of[551,552]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
p.groupby=['area','branch','sort_key'];p.sort_by_metric='sort_key';p.timeseries_limit_metric='sort_key';p.order_desc=false;
p.order_by_cols=[['sort_key',true]];
p.column_config=p.column_config||{};p.column_config.sort_key={customColumnName:''};
let rr=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('SORTKEY',id,rr.status);
}
let d=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=d.css;
for(let id of[551,552]){
css+='\n/*AREA-SORTKEY*/#chart-id-'+id+' th:nth-child(3),#chart-id-'+id+' td:nth-child(3){display:none!important}';
css+='#chart-id-'+id+' thead th:nth-child(n+4):nth-child(-n+11){background:#ffc000!important;color:#000!important}';
css+='#chart-id-'+id+' thead th:nth-child(n+12):nth-child(-n+19){background:#1f77b4!important;color:#fff!important}';
css+='#chart-id-'+id+' thead th:nth-child(n+20){background:#d9d9d9!important;color:#000!important}';
}
let rd=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('CSS177',rd.status);
})();
