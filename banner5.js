(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let css=d.css+'\n/*BANNER-INTEGRATED4*/.chart-slice:has(#chart-id-529) div{overflow:visible!important}#chart-id-529{z-index:10!important}';
let r=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('BANNER4',r.status);
})();
