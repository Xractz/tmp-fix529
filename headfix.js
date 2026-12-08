(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let dash=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=dash.css+'\n/*AREA-HEADWRAP*/#chart-id-551 th,#chart-id-552 th{white-space:normal!important;font-size:8.5px!important;line-height:1.1!important}';
let r=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('HEADWRAP',r.status);
})();
