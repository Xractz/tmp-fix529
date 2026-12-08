(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let add='/*BANNER-GRAD*/.chart-slice:has(#chart-id-529){background:linear-gradient(100deg,#f5b731 0 250px,#003d79 360px)!important}.chart-slice:has(#chart-id-529) div:has(>.header-title){background:transparent!important}';
let css=(d.css||'').split('/*BANNER-GRAD*/')[0]+'\n'+add;
let r=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('BANNERGRAD',r.status);
})();
