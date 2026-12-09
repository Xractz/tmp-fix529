(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
let marker='/*JF-HOVER-FIRSTROW*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let r=marker;
r+='#chart-id-539 tbody tr:first-child td[title]:hover::after{top:calc(100% + 4px);bottom:auto;}';
r+='#chart-id-540 tbody tr:first-child td[title]:hover::before{top:calc(100% + 4px);bottom:auto;}';
let put=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({css:css+r})});
console.log('HOVERFIRST css',put.status);
})();
