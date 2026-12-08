(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let add='/*AMT-TOT-RED*/#chart-id-528 tfoot td:nth-child(n+18):nth-child(-n+25){background:#f4cccc!important}#chart-id-528 tfoot td:nth-child(n+18):nth-child(-n+25)::before{content:"\\2191 ";color:#b71c1c!important;font-weight:700}';
let css=(d.css||'').split('/*AMT-TOT-RED*/')[0]+'\n'+add;
let r=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('AMTTOTRED',r.status);
})();
