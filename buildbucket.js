(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let B=[['b130','a0','a30','1-30'],['b3160','a30','a60','31-60'],['b6190','a60','a90','61-90'],['b91120','a90','a120','91-120'],['b121150','a120','a150','121-150'],['b151180','a150','a180','151-180'],['b180up','a180',null,'180 UP'],['kol2','akol2',null,'KOL 2']];
let raw=(side,b)=>b[2]?'(sum('+side+'_'+b[1]+')-sum('+side+'_'+b[2]+'))':'sum('+side+'_'+b[1]+')';
let newMetrics=[];
for(let side of['tm','lm'])for(let b of B){
newMetrics.push({metric_name:side+'_'+b[0]+'_pct',verbose_name:side.toUpperCase()+' '+b[3]+' %',metric_type:'sql',expression:raw(side,b)+'/sum('+side+'_atot)',d3format:'.2%'});
newMetrics.push({metric_name:side+'_'+b[0]+'_rp',verbose_name:side.toUpperCase()+' '+b[3]+' Rp juta',metric_type:'sql',expression:raw(side,b)+'/1000000',d3format:',d'});
}
for(let b of B){
newMetrics.push({metric_name:'diff_'+b[0]+'_pct',verbose_name:'DIFF '+b[3]+' %',metric_type:'sql',expression:raw('tm',b)+'/sum(tm_atot)-'+raw('lm',b)+'/sum(lm_atot)',d3format:'.2%'});
newMetrics.push({metric_name:'diff_'+b[0]+'_rp',verbose_name:'DIFF '+b[3]+' Rp juta',metric_type:'sql',expression:'('+raw('tm',b)+'-'+raw('lm',b)+')/1000000',d3format:',d'});
}
for(let dsid of[39,42]){
let d=(await(await fetch('/api/v1/dataset/'+dsid)).json()).result;
let names=new Set(d.metrics.map(m=>m.metric_name));
let add=newMetrics.filter(m=>!names.has(m.metric_name));
if(add.length){
let r=await fetch('/api/v1/dataset/'+dsid,{method:'PUT',headers:H,body:JSON.stringify({metrics:d.metrics.concat(add)})});
console.log('BUCKETMETRICS',dsid,r.status,add.length,(await r.text()).slice(0,200));
}else console.log('BUCKETMETRICS',dsid,'exists');
}
let labels={};
for(let b of B){
labels['tm_'+b[0]+'_pct']='1.'+b[3]+' PRY';labels['lm_'+b[0]+'_pct']='1.'+b[3]+' PRY LM';labels['diff_'+b[0]+'_pct']='1.DIFF '+b[3];
labels['tm_'+b[0]+'_rp']='1.'+b[3]+' PRY';labels['lm_'+b[0]+'_rp']='1.'+b[3]+' PRY LM';labels['diff_'+b[0]+'_rp']='1.DIFF '+b[3];
}
async function cloneChart(oldId,name,kind){
let ch=(await(await fetch('/api/v1/chart/'+oldId)).json()).result;
let p=JSON.parse(ch.params);
if(kind){
let suffix=kind==='pct'?'_pct':'_rp';
let ms=[];
for(let side of['tm','lm','diff'])for(let b of B)ms.push(side+'_'+b[0]+suffix);
let extra=(p.metrics||[]).filter(m=>typeof m!=='string');
p.metrics=ms.concat(extra);
let cc={};
for(let k in(p.column_config||{}))if(!/^(tm|lm|diff)_a/.test(k))cc[k]=p.column_config[k];
for(let m of ms)cc[m]={customColumnName:labels[m],d3NumberFormat:kind==='pct'?'.2%':',d'};
p.column_config=cc;
let cf=(p.conditional_formatting||[]).filter(x=>!/^(diff)_a/.test(x.column||''));
for(let b of B){
cf.push({column:'diff_'+b[0]+suffix,operator:'<',targetValue:0,colorScheme:'#d9ead3'});
cf.push({column:'diff_'+b[0]+suffix,operator:'>',targetValue:0,colorScheme:'#f4cccc'});
}
p.conditional_formatting=cf;
}
let body={slice_name:name,datasource_id:ch.datasource_id,datasource_type:ch.datasource_type,viz_type:ch.viz_type,params:JSON.stringify(p)};
let r=await fetch('/api/v1/chart/',{method:'POST',headers:H,body:JSON.stringify(body)});
let j=await r.json();
console.log('BUCKETCHART',name,r.status,j.id||JSON.stringify(j).slice(0,200));
return j.id;
}
async function cloneDash(oldId,title,slug,chartMap){
let ex=await fetch('/api/v1/dashboard/'+slug);
if(ex.status===200){let e=(await ex.json()).result;console.log('BUCKETDASH exists',slug,e.id);return e.id;}
let d=(await(await fetch('/api/v1/dashboard/'+oldId)).json()).result;
let remap=s=>{for(let o in chartMap)s=s.split('#chart-id-'+o).join('#chart-id-'+chartMap[o]);for(let o in chartMap)s=s.replace(new RegExp('\\\\b'+o+'\\\\b','g'),chartMap[o]);return s;};
let body={dashboard_title:title,slug:slug,css:remap(d.css||''),position_json:remap(d.position_json||'{}'),json_metadata:remap(d.json_metadata||'{}'),published:true};
let r=await fetch('/api/v1/dashboard/',{method:'POST',headers:H,body:JSON.stringify(body)});
let j=await r.json();
console.log('BUCKETDASH',title,r.status,j.id||JSON.stringify(j).slice(0,300));
return j.id;
}
let c527=await cloneChart(527,'AREA CLUSTER - PERCENTAGE (BUCKET)','pct');
let c528=await cloneChart(528,'AREA CLUSTER - AMOUNT (BUCKET)','rp');
let c529=await cloneChart(529,'REALTIME QUICK COUNT BY BUCKET',null);
let d1=await cloneDash(170,'QC BUCKET BY AREA CLUSTER','qc-bucket-by-area-cluster',{527:c527,528:c528,529:c529});
let c551=await cloneChart(551,'AREA - PERCENTAGE (BUCKET)','pct');
let c552=await cloneChart(552,'AREA - AMOUNT (BUCKET)','rp');
let c553=await cloneChart(553,'REALTIME QUICK COUNT BY BUCKET',null);
let d2=await cloneDash(177,'QC BUCKET BY AREA','qc-bucket-by-area',{551:c551,552:c552,553:c553});
for(let pair of[[c527,d1],[c528,d1],[c529,d1],[c551,d2],[c552,d2],[c553,d2]]){
let r=await fetch('/api/v1/chart/'+pair[0],{method:'PUT',headers:H,body:JSON.stringify({dashboards:[pair[1]]})});
console.log('BUCKETLINK',pair[0],pair[1],r.status);
}
console.log('BUCKETDONE',d1,d2,c527,c528,c529,c551,c552,c553);
})();
