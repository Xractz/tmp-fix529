(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let jobs=[{db:170,amt:528,name:'AREA CLUSTER - AMOUNT GRAND TOTAL'},{db:179,amt:558,name:'AREA CLUSTER - AMOUNT GRAND TOTAL (BUCKET)'}];
for(let job of jobs){
let ch=(await(await fetch('/api/v1/chart/'+job.amt)).json()).result;
let p=JSON.parse(ch.params);
let np=JSON.parse(JSON.stringify(p));
np.groupby=[{label:'Grand Total',sqlExpression:"'Grand Total'"}];
np.show_totals=false;np.page_length=10;np.row_limit=10;np.order_by_cols=[];np.sort_by_metric=null;np.timeseries_limit_metric=null;
np.column_config=np.column_config||{};np.column_config['Grand Total']={customColumnName:'Grand Total'};
let body={slice_name:job.name,viz_type:ch.viz_type,datasource_id:ch.datasource_id,datasource_type:ch.datasource_type,params:JSON.stringify(np),dashboards:[job.db]};
let r=await fetch('/api/v1/chart/',{method:'POST',headers:H,body:JSON.stringify(body)});
let rj=await r.json();let nid=rj.id;
console.log('QCGTFIX create',job.db,r.status,nid,JSON.stringify(rj).slice(0,160));
if(!nid)continue;
p.show_totals=false;
let qc=ch.query_context?JSON.parse(ch.query_context):null;
if(qc&&qc.form_data)qc.form_data.show_totals=false;
let up={params:JSON.stringify(p)};if(qc)up.query_context=JSON.stringify(qc);
let ru=await fetch('/api/v1/chart/'+job.amt,{method:'PUT',headers:H,body:JSON.stringify(up)});
console.log('QCGTFIX totals off',job.amt,ru.status);
let db=(await(await fetch('/api/v1/dashboard/'+job.db)).json()).result;
let pos=JSON.parse(db.position_json);
let amtKey=null;for(let k in pos){if(pos[k]&&pos[k].type==='CHART'&&pos[k].meta&&pos[k].meta.chartId===job.amt)amtKey=k}
let amtComp=pos[amtKey];let rowKey=amtComp.parents[amtComp.parents.length-1];let gridKey=amtComp.parents[amtComp.parents.length-2];
let newRow='ROW-gt-'+nid,newChart='CHART-gt-'+nid;
let rowComp=JSON.parse(JSON.stringify(pos[rowKey]));rowComp.id=newRow;rowComp.children=[newChart];
let chartComp=JSON.parse(JSON.stringify(amtComp));chartComp.id=newChart;chartComp.meta.chartId=nid;chartComp.meta.height=8;chartComp.meta.width=12;chartComp.parents=amtComp.parents.slice(0,-1).concat([newRow]);
pos[newRow]=rowComp;pos[newChart]=chartComp;
let grid=pos[gridKey];let idx=grid.children.indexOf(rowKey);grid.children.splice(idx+1,0,newRow);
amtComp.meta.height=Math.max(60,(amtComp.meta.height||73)-8);
let md=JSON.parse(db.json_metadata||'{}');
for(let f of (md.native_filter_configuration||[])){if(f.chartsInScope&&f.chartsInScope.includes(job.amt)&&!f.chartsInScope.includes(nid))f.chartsInScope.push(nid)}
let css=db.css||'';let marker='/*QC-GT-FIX*/';
let rule=marker+'#chart-id-527 table,#chart-id-528 table,#chart-id-557 table,#chart-id-558 table,#chart-id-'+nid+' table{width:100%!important;max-width:100%!important}'
+'.chart-slice:has(#chart-id-'+nid+') .header-title{display:none!important}'
+'#chart-id-'+nid+' thead{display:none!important}'
+'#chart-id-'+nid+' td{font-weight:700!important;font-size:7px!important;letter-spacing:-.2px!important;padding-left:1px!important;padding-right:1px!important}'
+'#chart-id-'+nid+' td:nth-child(1){background:#d9d9d9!important;font-size:9px!important}'
+'#chart-id-'+nid+' td:nth-child(n+2):nth-child(-n+9){background:#ffe599!important}'
+'#chart-id-'+nid+' td:nth-child(n+10):nth-child(-n+17){background:#2e75b6!important;color:#fff!important}'
+'#chart-id-'+nid+' td:has(>span.dn){background:#d9ead3!important}'
+'#chart-id-'+nid+' td:has(>span.dp){background:#f4cccc!important}'
+'#chart-id-'+nid+' td:has(>span.dn)::before{content:"\\25BC ";color:#1b5e20}'
+'#chart-id-'+nid+' td:has(>span.dp)::before{content:"\\25B2 ";color:#7f1d1d}'
+'#chart-id-'+nid+' td{overflow:hidden!important;position:relative}'
+'#chart-id-'+nid+' tbody tr:hover td{overflow:visible!important;z-index:50}'
+'#chart-id-'+nid+' span.amtv{position:relative}'
+'#chart-id-'+nid+' span.amtv:hover::after{content:attr(title);position:absolute;left:50%;bottom:130%;transform:translateX(-50%);background:#222;color:#fff;font-weight:700;padding:2px 6px;border-radius:3px;white-space:nowrap;z-index:999}';
let i=css.indexOf(marker);if(i>=0){let j=css.indexOf('/*',i+marker.length);css=css.slice(0,i)+rule+(j>=0?css.slice(j):'')}else css=css+rule;
let rd=await fetch('/api/v1/dashboard/'+job.db,{method:'PUT',headers:H,body:JSON.stringify({position_json:JSON.stringify(pos),json_metadata:JSON.stringify(md),css:css})});
console.log('QCGTFIX dashboard',job.db,rd.status,'newchart',nid);
}
for(let pair of[[177,[551,552]],[180,[560,561]]]){
let db=(await(await fetch('/api/v1/dashboard/'+pair[0])).json()).result;let css=db.css||'';let marker='/*QC-RIGHT-FIX*/';
let rule=marker+pair[1].map(id=>'#chart-id-'+id+' table').join(',')+'{width:100%!important;max-width:100%!important}';
let i=css.indexOf(marker);if(i>=0){let j=css.indexOf('/*',i+marker.length);css=css.slice(0,i)+rule+(j>=0?css.slice(j):'')}else css=css+rule;
let rd=await fetch('/api/v1/dashboard/'+pair[0],{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('QCGTFIX right',pair[0],rd.status);
}
})();
