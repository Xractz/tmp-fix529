(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let dsid of[39,42]){
let d=(await(await fetch('/api/v1/dataset/'+dsid)).json()).result;
let ms=d.metrics.map(m=>{
let e=m.expression||'';
if(/_(b130|b3160|b6190|b91120|b121150|b151180|b180up|kol2)_pct$/.test(m.metric_name)){
e=e.split('/sum(tm_atot)').join('/nullIf(sum(tm_atot),0)').split('/sum(lm_atot)').join('/nullIf(sum(lm_atot),0)');
}
return {id:m.id,metric_name:m.metric_name,verbose_name:m.verbose_name,metric_type:m.metric_type,expression:e,description:m.description,d3format:m.d3format,warning_text:m.warning_text,extra:m.extra};
});
let r=await fetch('/api/v1/dataset/'+dsid,{method:'PUT',headers:H,body:JSON.stringify({metrics:ms})});
console.log('FIXDIV',dsid,r.status);
}
})();
