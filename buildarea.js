(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql=await(await fetch('https://cdn.jsdelivr.net/gh/Xractz/tmp-fix529@509473d962bc41f3ee4bd67a92d489297639c2ca/dataset42-area.sql')).text();
console.log('AREASQL',sql.length);
if(sql.length!==7112)return;
let ds39=(await(await fetch('/api/v1/dataset/39')).json()).result;
let metrics=ds39.metrics.filter(m=>m.metric_name!=='count').map(m=>({metric_name:m.metric_name,verbose_name:m.verbose_name,expression:m.expression,description:m.description,d3format:m.d3format,extra:m.extra,warning_text:m.warning_text}));
let cols=ds39.columns.map(x=>({column_name:x.column_name,verbose_name:x.verbose_name,type:x.type,expression:x.expression,description:x.description,filterable:x.filterable,groupby:x.groupby,is_dttm:x.is_dttm,python_date_format:x.python_date_format,advanced_data_type:x.advanced_data_type,extra:x.extra}));
let r=await fetch('/api/v1/dataset/',{method:'POST',headers:H,body:JSON.stringify({database:1,table_name:'qc_by_balance_area',sql:sql,owners:[15]})});
let j=await r.json();console.log('DATASET42',r.status,JSON.stringify(j).slice(0,300));
if(r.status>=300)return;
let dsid=j.id;
let rp=await fetch('/api/v1/dataset/'+dsid,{method:'PUT',headers:H,body:JSON.stringify({metrics:metrics,columns:cols})});
console.log('DATASET42PUT',rp.status,(await rp.text()).slice(0,300));
async function cloneChart(oldId,name,fn){
let ch=(await(await fetch('/api/v1/chart/'+oldId)).json()).result;
let p=JSON.parse(ch.params);p.datasource=dsid+'__table';fn(p);
let rr=await fetch('/api/v1/chart/',{method:'POST',headers:H,body:JSON.stringify({slice_name:name,viz_type:ch.viz_type,datasource_id:dsid,datasource_type:'table',params:JSON.stringify(p),owners:[15]})});
let jj=await rr.json();console.log('CHARTNEW',name,rr.status,jj.id,JSON.stringify(jj).slice(0,200));return jj.id;
}
function tableFn(p){
p.groupby=['area','branch'];p.order_by_cols=[['area',true],['branch',true]];
p.sort_by_metric='area';p.timeseries_limit_metric='area';p.order_desc=false;
p.show_totals=false;p.row_limit=10000;
p.column_config=p.column_config||{};delete p.column_config.area_cluster;
p.column_config.area={customColumnName:'AREA REF'};
p.column_config.branch={customColumnName:'BRANCH_IBAM_REFERRAL'};
}
let pctId=await cloneChart(527,'AREA - PERCENTAGE',tableFn);
let amtId=await cloneChart(528,'AREA - AMOUNT',tableFn);
let banId=await cloneChart(529,'REALTIME QUICK COUNT BY BALANCE',p=>{});
if(!pctId||!amtId||!banId)return;
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let css=d.css.split('#chart-id-527').join('#chart-id-'+pctId).split('#chart-id-528').join('#chart-id-'+amtId).split('#chart-id-529').join('#chart-id-'+banId);
for(let id of[pctId,amtId]){
css+='\n#chart-id-'+id+' table{table-layout:fixed!important;width:100%!important}';
css+='#chart-id-'+id+' th:nth-child(1),#chart-id-'+id+' td:nth-child(1){width:7%!important}';
css+='#chart-id-'+id+' th:nth-child(2),#chart-id-'+id+' td:nth-child(2){width:11%!important;text-align:left!important}';
css+='#chart-id-'+id+' th:nth-child(n+3),#chart-id-'+id+' td:nth-child(n+3){width:3.416%!important}';
css+='#chart-id-'+id+' td{font-size:9px!important}';
css+='#chart-id-'+id+' thead th:nth-child(-n+2){background:#d9d9d9!important;color:#000!important}';
css+='#chart-id-'+id+' thead th:nth-child(n+3):nth-child(-n+10){background:#ffc000!important;color:#000!important}';
css+='#chart-id-'+id+' thead th:nth-child(n+11):nth-child(-n+18){background:#1f77b4!important;color:#fff!important}';
css+='#chart-id-'+id+' thead th:nth-child(n+19){background:#d9d9d9!important;color:#000!important}';
}
let pos=JSON.parse(d.position_json);
function walk(o){if(!o||typeof o!=='object')return;
if(o.meta&&o.meta.chartId){if(o.meta.chartId===527){o.meta.chartId=pctId;o.meta.height=150;}else if(o.meta.chartId===528){o.meta.chartId=amtId;o.meta.height=150;}else if(o.meta.chartId===529){o.meta.chartId=banId;}}
for(let k in o)walk(o[k]);}
walk(pos);
let md=JSON.parse(d.json_metadata||'{}');
let idmap={527:pctId,528:amtId,529:banId};
(md.native_filter_configuration||[]).forEach(f=>{
(f.targets||[]).forEach(t=>{if(t.datasetId===39)t.datasetId=dsid;if(t.column&&t.column.name==='area_cluster')t.column.name='area';});
if(f.chartsInScope)f.chartsInScope=f.chartsInScope.map(x=>idmap[x]||x);
});
if(md.chart_configuration){let nc={};for(let k in md.chart_configuration)nc[idmap[k]||k]=md.chart_configuration[k];md.chart_configuration=nc;}
let rd=await fetch('/api/v1/dashboard/',{method:'POST',headers:H,body:JSON.stringify({dashboard_title:'QC BALANCE BY AREA',slug:'qc-balance-by-area',css:css,position_json:JSON.stringify(pos),json_metadata:JSON.stringify(md),published:true,owners:[15]})});
let jd=await rd.json();console.log('DASHNEW',rd.status,jd.id,JSON.stringify(jd).slice(0,300));
if(rd.status<300){for(let cid of[pctId,amtId,banId]){
let ru=await fetch('/api/v1/chart/'+cid,{method:'PUT',headers:H,body:JSON.stringify({dashboards:[jd.id]})});
console.log('LINK',cid,ru.status);}}
console.log('AREAIDS',dsid,pctId,amtId,banId);
})();
