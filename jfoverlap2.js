(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
let marker='/*JF-NO-OVERLAP2*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let r=marker+'#chart-id-539 th,#chart-id-539 td{font-size:7px!important;letter-spacing:-0.2px!important;}#chart-id-540 th,#chart-id-540 td{font-size:8px!important;}#chart-id-539 th,#chart-id-540 th{white-space:normal!important;line-height:1.1!important;}';
let put=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({css:css+r})});
console.log('OVERLAP2 css',put.status);
})();
