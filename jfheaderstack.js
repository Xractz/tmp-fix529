(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
let marker='/*JF-HEADER-STACK*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let r=marker;
for(let ch of[539,540]){
let at='#chart-id-'+ch+' ';
r+=at+'th{font-size:9.5px!important;line-height:1.15!important;white-space:normal!important;word-break:normal!important;overflow:hidden!important;text-overflow:clip!important;padding:4px 1px!important;vertical-align:middle!important;text-align:center!important;}';
r+=at+'td{overflow:hidden!important;text-overflow:clip!important;white-space:nowrap!important;padding-left:1px!important;padding-right:1px!important;}';
}
r+='#chart-id-539 td{font-size:7px!important;letter-spacing:-0.2px!important;}#chart-id-540 td{font-size:8.5px!important;}';
let put=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({css:css+r})});
console.log('HEADERSTACK css',put.status);
})();
