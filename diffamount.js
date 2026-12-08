(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let a=(await(await fetch('/api/v1/chart/527')).json()).result;
let b=(await(await fetch('/api/v1/chart/528')).json()).result;
let pa=JSON.parse(a.params),pb=JSON.parse(b.params);
console.log('CF527',JSON.stringify(pa.conditional_formatting));
console.log('CF528BEFORE',JSON.stringify(pb.conditional_formatting));
pb.conditional_formatting=(pa.conditional_formatting||[]).map(x=>{
let y=Object.assign({},x);y.column=x.column.replace('_pct','_rp');return y;});
let r=await fetch('/api/v1/chart/528',{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(pb)})});
console.log('DIFFAMOUNT',r.status,pb.conditional_formatting.length);
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let css=d.css||'';
if(!css.includes('DIFF-AMOUNT-ARROW')){
css+='\n/*DIFF-AMOUNT-ARROW*/#chart-id-528 td.superset-g9l6au::before{content:"\\2193 ";color:#1b5e20;font-weight:700}#chart-id-528 td.superset-qbcjd5::before{content:"\\2191 ";color:#b71c1c;font-weight:700}';
let rd=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('DIFFAMOUNTCSS',rd.status,css.length);}
})();
