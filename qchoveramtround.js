(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let dsid of[39,42]){
let d=(await(await fetch('/api/v1/dataset/'+dsid)).json()).result;
let changed=0;
let metrics=d.metrics.map(m=>{
let e=m.expression||'';
if(/_rp$/.test(m.metric_name)&&!e.startsWith('round((')){e='round(('+e+'),0)';changed++}
return{id:m.id,metric_name:m.metric_name,verbose_name:m.verbose_name,metric_type:m.metric_type,expression:e,description:m.description,d3format:m.d3format,warning_text:m.warning_text,extra:m.extra};
});
let r=await fetch('/api/v1/dataset/'+dsid,{method:'PUT',headers:H,body:JSON.stringify({metrics:metrics})});
console.log('QCHOVERAMT dataset',dsid,r.status,'changed',changed);
}
})();
