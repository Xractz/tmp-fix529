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
for(let dsid of[39,42]){
let d=(await(await fetch('/api/v1/dataset/'+dsid)).json()).result;
let names=new Set(d.metrics.map(m=>m.metric_name));
let add=newMetrics.filter(m=>!names.has(m.metric_name));
let keep=d.metrics.map(m=>({id:m.id,metric_name:m.metric_name,verbose_name:m.verbose_name,metric_type:m.metric_type,expression:m.expression,description:m.description,d3format:m.d3format,warning_text:m.warning_text,extra:m.extra}));
let r=await fetch('/api/v1/dataset/'+dsid,{method:'PUT',headers:H,body:JSON.stringify({metrics:keep.concat(add)})});
console.log('FIXMETRICS',dsid,r.status,add.length,(await r.text()).slice(0,600));
}
})();
