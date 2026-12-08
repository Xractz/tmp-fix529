(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let add='/*AMOUNT-TOTALS3*/#chart-id-528 tfoot td:nth-child(n+18):nth-child(-n+25){background:#d9ead3!important}';
let css=(d.css||'').split('/*AMOUNT-TOTALS3*/')[0]+'\n'+add;
let r=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('AMOUNTTOTALS3',r.status);
})();
