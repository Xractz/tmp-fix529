(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
let marker='/*JF-HOVER-FIRSTROW2*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let r=marker;
r+='#chart-id-539 tbody tr:first-child td[title]:hover,#chart-id-540 tbody tr:first-child td[title]:hover{z-index:999!important;overflow:visible!important;}';
r+='#chart-id-539 tbody tr:first-child td[title]:hover::after{z-index:1000!important;}';
r+='#chart-id-540 tbody tr:first-child td[title]:hover::before{z-index:1000!important;}';
let put=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({css:css+r})});
console.log('HOVERFIRST2 css',put.status);
})();
