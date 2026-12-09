(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let map={177:[551,552],180:[560,561]};
for(let id of[177,180]){
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
let css=d.css||'';
let marker='/*QC-DESIGN-BLUEGRAY*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let r=marker;
for(let ch of map[id]){
let p='#chart-id-'+ch;
r+=p+' th:nth-child(1){background:#b9c9dd!important;}';
r+=p+' th:nth-child(2){background:#d8c9a8!important;}';
r+=p+' td:nth-child(1){background:#dbe5f1!important;}';
r+=p+' td:nth-child(2){background:#efe6d2!important;}';
r+=p+' td:nth-child(3){background:#ffffff!important;}';
let bt=p+' tbody tr:has(>td:nth-child(3).superset-5wydb0)>';
r+=bt+'td:nth-child(1){background:#dbe5f1!important;}';
r+=bt+'td:nth-child(2){background:#efe6d2!important;}';
r+=bt+'td:nth-child(3){background:#b9c9dd!important;}';
let at=p+' tbody tr:has(>td:nth-child(2).superset-uqlbpa)>';
r+=at+'td:nth-child(1){background:#dbe5f1!important;}';
r+=at+'td:nth-child(2){background:#b9c9dd!important;border-right-color:transparent!important;color:transparent!important;position:relative!important;}';
r+=at+'td:nth-child(3){background:#b9c9dd!important;border-left-color:transparent!important;}';
r+=at+'td:nth-child(2)::after{content:"Total";position:absolute;left:calc(50% + 90px);top:50%;transform:translate(-50%,-50%);color:#000;font-weight:700;}';
}
let put=await fetch('/api/v1/dashboard/'+id,{method:'PUT',headers:H,body:JSON.stringify({css:css+r})});
console.log('DESIGN',id,put.status);
}
})();
