(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let id of[551,552]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
p.conditional_formatting=(p.conditional_formatting||[]).filter(x=>x.column!=='mufnet_label'&&x.column!=='branch_ibam');
p.conditional_formatting.push({column:'mufnet_label',operator:'=',targetValue:'Total',colorScheme:'#d9d9d9'});
p.conditional_formatting.push({column:'branch_ibam',operator:'=',targetValue:'Total',colorScheme:'#bfbfbf'});
let r=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('TOTALCF',id,r.status,p.conditional_formatting.length);
}
let dash=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let lines=dash.css.split('\n');
let kept=lines.filter(l=>!(l.includes('tbody tr:nth-child(')&&l.includes('td'))&&!l.includes(':not(:nth-child('));
console.log('CSSPOS',dash.css.length,kept.join('\n').length);
let r=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:kept.join('\n')})});
console.log('DASH177POS',r.status);
})();
