(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ch=(await(await fetch('/api/v1/chart/540')).json()).result;
let p=JSON.parse(ch.params||'{}');
for(let col of p.all_columns||[]){
if(col&&col.expressionType==='SQL'&&col.sqlExpression&&!col.sqlExpression.endsWith('*100')){
col.sqlExpression='('+col.sqlExpression+')*100';
}
}
for(let k in p.column_config||{}){
if(p.column_config[k].d3NumberFormat==='.2%')p.column_config[k].d3NumberFormat='.2f"%"';
}
let put=await fetch('/api/v1/chart/540',{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('HOVERAPPLY chart540',put.status);
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
let marker='/*JF-HOVER-VALUE*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let r=marker;
for(let id of[539,540]){
let at='#chart-id-'+id+' ';
r+=at+'tbody td{position:relative;}';
r+=at+'tbody td[title]:hover{overflow:visible!important;z-index:999;}';
r+=at+'tbody td[title]:hover::after{position:absolute;left:50%;bottom:calc(100% + 4px);transform:translateX(-50%);background:#111827;color:#fff;padding:4px 8px;border-radius:4px;font-size:12px;font-weight:600;line-height:1.2;white-space:nowrap;pointer-events:none;z-index:1000;box-shadow:0 2px 8px rgba(0,0,0,.35);}';
}
r+='#chart-id-539 tbody td[title]:hover::after{content:attr(title);}';
r+='#chart-id-540 tbody td[title]:hover::after{content:attr(title) "%";}';
put=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({css:css+r})});
console.log('HOVERAPPLY css',put.status);
})();
