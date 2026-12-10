(async()=>{let c=await(await fetch('/api/v1/security/csrf_token/')).json();let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let bal=['a0','a30','a60','a90','a120','a150','a180','akol2'];
let buck={b130:['a0','a30'],b3160:['a30','a60'],b6190:['a60','a90'],b91120:['a90','a120'],b121150:['a120','a150'],b151180:['a150','a180'],b180up:['a180',null],kol2:['akol2',null]};
function expr(name){let m=name.match(/^(tm|lm|diff)_(.+)_rp$/);if(!m)return null;let side=m[1],k=m[2];
if(bal.includes(k)){if(side==='diff')return 'round((sum(tm_'+k+')-sum(lm_'+k+'))/1000000000,3)';return 'round(sum('+side+'_'+k+')/1000000000,3)'}
if(buck[k]){let a=buck[k][0],b=buck[k][1];let t=b?'sum(tm_'+a+'-tm_'+b+')':'sum(tm_'+a+')';let l=b?'sum(lm_'+a+'-lm_'+b+')':'sum(lm_'+a+')';if(side==='diff')return 'round(('+t+'-'+l+')/1000000,0)';return 'round('+(side==='tm'?t:l)+'/1000000,0)'}
return null}
for(let did of[39,42]){let ds=(await(await fetch('/api/v1/dataset/'+did)).json()).result;let changed=0;let metrics=ds.metrics.map(mt=>{let e=expr(mt.metric_name);if(e){changed++;mt={...mt,expression:e}}return{id:mt.id,metric_name:mt.metric_name,verbose_name:mt.verbose_name,metric_type:mt.metric_type,expression:mt.expression,description:mt.description,d3format:mt.d3format,warning_text:mt.warning_text,extra:mt.extra}});
let r=await fetch('/api/v1/dataset/'+did,{method:'PUT',headers:H,body:JSON.stringify({metrics:metrics})});console.log('QCNUM dataset',did,r.status,'changed',changed)}
for(let pair of[[528,'.3f'],[558,'.0f']]){let ch=(await(await fetch('/api/v1/chart/'+pair[0])).json()).result;let p=JSON.parse(ch.params);p.show_totals=true;p.column_config=p.column_config||{};for(let k in p.column_config){if(k.endsWith('_rp'))p.column_config[k]={...p.column_config[k],d3NumberFormat:',.'+pair[1].slice(1)}}
let r=await fetch('/api/v1/chart/'+pair[0],{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p),query_context:null})});console.log('QCNUM chart',pair[0],r.status)}
for(let pair of[[170,528,567],[179,558,568]]){let db=(await(await fetch('/api/v1/dashboard/'+pair[0])).json()).result;let pos=JSON.parse(db.position_json);let gtKey=null;
for(let k in pos){let v=pos[k];if(v&&v.type==='CHART'&&v.meta){if(v.meta.chartId===pair[2])gtKey=k;if(v.meta.chartId===pair[1])v.meta.height=73}}
if(gtKey){let parent=pos[gtKey].parents&&pos[gtKey].parents[pos[gtKey].parents.length-1];delete pos[gtKey];
for(let k in pos){let v=pos[k];if(v&&Array.isArray(v.children))v.children=v.children.filter(x=>x!==gtKey)}
if(parent&&pos[parent]&&(!pos[parent].children||pos[parent].children.length===0)){delete pos[parent];for(let k in pos){let v=pos[k];if(v&&Array.isArray(v.children))v.children=v.children.filter(x=>x!==parent)}}}
let md=JSON.parse(db.json_metadata);for(let f of md.native_filter_configuration||[]){if(Array.isArray(f.chartsInScope))f.chartsInScope=f.chartsInScope.filter(x=>x!==pair[2])}
let rd=await fetch('/api/v1/dashboard/'+pair[0],{method:'PUT',headers:H,body:JSON.stringify({position_json:JSON.stringify(pos),json_metadata:JSON.stringify(md)})});console.log('QCNUM dash',pair[0],rd.status,'gtKey',gtKey);
let del=await fetch('/api/v1/chart/'+pair[2],{method:'DELETE',headers:H});console.log('QCNUM delete chart',pair[2],del.status)}})()
