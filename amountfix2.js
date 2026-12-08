(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let add='/*AMOUNT-FIX2*/#chart-id-528 td{font-size:9px!important;letter-spacing:-.5px}#chart-id-528 tfoot td:nth-child(n+18){background:#d9ead3!important;color:#000!important}#chart-id-528 tfoot td:nth-child(n+18)::before{content:"\\2193 ";color:#1b5e20;font-weight:700}';
let css=(d.css||'').split('/*AMOUNT-FIX2*/')[0]+'\n'+add;
let r=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('AMOUNTFIX2',r.status);
})();
