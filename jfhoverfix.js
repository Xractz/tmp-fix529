(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ch=(await(await fetch('/api/v1/chart/540')).json()).result;
let p=JSON.parse(ch.params||'{}');
for(let k in p.column_config||{}){
if(p.column_config[k].d3NumberFormat==='.2f"%"')p.column_config[k].d3NumberFormat='.2f';
}
let put=await fetch('/api/v1/chart/540',{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('HOVERFIX chart540',put.status);
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
let marker='/*JF-HOVER-VALUE2*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let r=marker;
r+='#chart-id-540 tbody td[title]::after{content:"%";position:static;transform:none;background:none;color:inherit;padding:0;border-radius:0;font-size:inherit;font-weight:inherit;box-shadow:none;}';
r+='#chart-id-540 tbody td[title]:hover::before{content:attr(title) "%";position:absolute;left:50%;bottom:calc(100% + 4px);transform:translateX(-50%);background:#111827;color:#fff;padding:4px 8px;border-radius:4px;font-size:12px;font-weight:600;line-height:1.2;white-space:nowrap;pointer-events:none;z-index:1000;box-shadow:0 2px 8px rgba(0,0,0,.35);}';
put=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({css:css+r})});
console.log('HOVERFIX css',put.status);
})();
