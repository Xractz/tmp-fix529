(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ds39=(await(await fetch('/api/v1/dataset/39')).json()).result;
let metrics=ds39.metrics.filter(m=>m.metric_name!=='count').map(m=>({metric_name:m.metric_name,verbose_name:m.verbose_name,expression:m.expression,description:m.description,d3format:m.d3format,extra:m.extra,warning_text:m.warning_text}));
let r=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({metrics:metrics})});
console.log('METRICS42',r.status,(await r.text()).slice(0,200));
let d=await fetch('/api/v1/dashboard/qc-balance-by-area');
let j=await d.json();console.log('DASHBYSLUG',d.status,j.result&&j.result.id,j.result&&j.result.dashboard_title);
})();
