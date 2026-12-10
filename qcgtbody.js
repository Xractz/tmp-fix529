(async()=>{let c=await(await fetch('/api/v1/security/csrf_token/')).json();let H={'Content-Type':'application/json','X-CSRFToken':c.result};
// sign class only DIFF
for(let did of[39,42]){let ds=(await(await fetch('/api/v1/dataset/'+did)).json()).result;let metrics=ds.metrics.map(mt=>{if(/_(pct|rp)$/.test(mt.metric_name)&&!mt.metric_name.startsWith('diff_'))mt={...mt,expression:mt.expression.replace("',if(v<0,' dn',if(v>0,' dp',' dz')),\"","\"")};return{id:mt.id,metric_name:mt.metric_name,verbose_name:mt.verbose_name,metric_type:mt.metric_type,expression:mt.expression,description:mt.description,d3format:mt.d3format,warning_text:mt.warning_text,extra:mt.extra}});let r=await fetch('/api/v1/dataset/'+did,{method:'PUT',headers:H,body:JSON.stringify({metrics:metrics})});console.log('QCGT sign',did,r.status)}
// dataset39 GT body row
let ds=(await(await fetch('/api/v1/dataset/39')).json()).result;let sql=ds.sql;console.log('QCGT sql len',sql.length,'haslabel',sql.includes('area_cluster_label'));
if(!sql.includes('area_cluster_label')){
sql=sql.replace("{% set j=filter_values('jam_tarikan')%}","{% set j=filter_values('jam_tarikan')%}{% set fc=filter_values('area_cluster')%}{% set fa=filter_values('area')%}{% set fb=filter_values('branch')%}{% set fm=filter_values('mufnet')%}{% set fp=filter_values('portofolio')%}{% set fbank=filter_values('bank_pendanaan')%}{% set fog=filter_values('occupation_group')%}{% set fo=filter_values('occupation')%}{% set fjf=filter_values('flag_jf')%}");
let dims="area_cluster,area,branch,mufnet,portofolio,bank_pendanaan,occupation_group,occupation,flag_jf";
let newdims="if(area_cluster='','Grand Total',area_cluster)area_cluster_label,if(area_cluster='', '{{fc[0] if fc else \"\"}}',area_cluster)area_cluster,if(area_cluster='', '{{fa[0] if fa else \"\"}}',area)area,if(area_cluster='', '{{fb[0] if fb else \"\"}}',branch)branch,if(area_cluster='', '{{fm[0] if fm else \"\"}}',mufnet)mufnet,if(area_cluster='', '{{fp[0] if fp else \"\"}}',portofolio)portofolio,if(area_cluster='', '{{fbank[0] if fbank else \"\"}}',bank_pendanaan)bank_pendanaan,if(area_cluster='', '{{fog[0] if fog else \"\"}}',occupation_group)occupation_group,if(area_cluster='', '{{fo[0] if fo else \"\"}}',occupation)occupation,if(area_cluster='', '{{fjf[0] if fjf else \"\"}}',flag_jf)flag_jf,if(area_cluster='',1,0)sort_key";
sql=sql.replace("x.jam_tarikan jam_tarikan,"+dims+",","x.jam_tarikan jam_tarikan,"+newdims+",");
let conds=[['fc','area_cluster'],['fa','area'],['fb','branch'],['fm','mufnet'],['fp','portofolio'],['fbank','bank_pendanaan'],['fog','occupation_group'],['fo','occupation'],['fjf','flag_jf']].map(x=>"{% if "+x[0]+"%}AND "+x[1]+" IN({% for v in "+x[0]+"%}'{{v}}'{% if not loop.last%},{% endif%}{% endfor%}){% endif%}").join('');
sql=sql.replace(")x GROUP BY x.jam_tarikan,"+dims,")x WHERE 1=1"+conds+" GROUP BY GROUPING SETS((x.jam_tarikan,"+dims+"),(x.jam_tarikan))");
sql=sql.replace("jam_tarikan,''area_cluster,","jam_tarikan,''area_cluster_label,''area_cluster,");
sql=sql.replace("''flag_jf,0 tm_a0","''flag_jf,0 sort_key,0 tm_a0");
console.log('QCGT new len',sql.length,'label',sql.includes('area_cluster_label'),'grouping',sql.includes('GROUPING SETS'));
let r=await fetch('/api/v1/dataset/39',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});console.log('QCGT dataset39 sql',r.status);
// add columns
let ds2=(await(await fetch('/api/v1/dataset/39')).json()).result;let cols=ds2.columns.map(cl=>({id:cl.id,column_name:cl.column_name,verbose_name:cl.verbose_name,type:cl.type,expression:cl.expression,description:cl.description,filterable:cl.filterable,groupby:cl.groupby,is_dttm:cl.is_dttm,python_date_format:cl.python_date_format,advanced_data_type:cl.advanced_data_type,extra:cl.extra}));
for(let name of['area_cluster_label','sort_key'])if(!cols.some(cl=>cl.column_name===name))cols.push({column_name:name,verbose_name:name,type:name==='sort_key'?'INTEGER':'STRING',filterable:true,groupby:true,is_dttm:false});
let r2=await fetch('/api/v1/dataset/39',{method:'PUT',headers:H,body:JSON.stringify({columns:cols})});console.log('QCGT columns',r2.status);
}
// charts cluster GT body
for(let id of[527,528,557,558]){let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;let p=JSON.parse(ch.params);p.groupby=['area_cluster_label'];p.show_totals=false;
if(!p.metrics.some(m=>typeof m==='object'&&m.label==='sort_key'))p.metrics.push({expressionType:'SQL',sqlExpression:'max(sort_key)',label:'sort_key',hasCustomLabel:true});
p.sort_by_metric={expressionType:'SQL',sqlExpression:'max(sort_key)',label:'sort_key',hasCustomLabel:true};p.order_desc=false;p.order_by_cols=['["area_cluster_label",true]'];
p.column_config=p.column_config||{};p.column_config.area_cluster_label={customColumnName:'AREA CLUSTER',columnWidth:9};p.column_config.sort_key={columnWidth:0};
let cf=p.conditional_formatting||[];if(!cf.some(x=>x.column==='area_cluster_label'))cf.push({column:'area_cluster_label',operator:'=',targetValue:'Grand Total',colorScheme:'#e7e6e6'});p.conditional_formatting=cf;
let body={params:JSON.stringify(p)};if(ch.query_context){try{let qc=JSON.parse(ch.query_context);qc.queries.forEach(q=>{q.columns=['area_cluster_label'];q.metrics=p.metrics;q.orderby=[[{expressionType:'SQL',sqlExpression:'max(sort_key)',label:'sort_key',hasCustomLabel:true},true],['area_cluster_label',true]]});body.query_context=JSON.stringify(qc)}catch(e){}}
let r=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify(body)});console.log('QCGT chart',id,r.status)}
// banner exclude GT row
for(let id of[529,559]){let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;let p=JSON.parse(ch.params);p.adhoc_filters=p.adhoc_filters||[];if(!JSON.stringify(p.adhoc_filters).includes('sort_key'))p.adhoc_filters.push({expressionType:'SIMPLE',subject:'sort_key',operator:'==',comparator:0,clause:'WHERE',sqlExpression:null,isExtra:false});let r=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});console.log('QCGT banner',id,r.status)}
})()
