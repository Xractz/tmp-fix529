(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let add='/*BANNER-SHIFT*/.chart-slice:has(#chart-id-529) div:has(>.header-title){padding-left:590px!important}#chart-id-529{margin-left:552px!important}';
let css=(d.css||'').split('/*BANNER-SHIFT*/')[0]+'\n'+add;
let r=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('BANNERSHIFT',r.status);
})();
