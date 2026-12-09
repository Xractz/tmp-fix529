(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let map={177:[551,552],180:[560,561]};
for(let id of[177,180]){
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
let css=d.css||'';
let marker='/*QC-TOTAL-TEXT*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let r=marker;
for(let ch of map[id]){
let at='#chart-id-'+ch+' tbody tr:has(>td:nth-child(2).superset-uqlbpa)>';
r+=at+'td:nth-child(2){color:#000!important;text-align:left!important;padding-left:calc(50% + 70px)!important;box-sizing:border-box!important;overflow:visible!important;}';
r+=at+'td:nth-child(2)::after{content:none!important;}';
}
let put=await fetch('/api/v1/dashboard/'+id,{method:'PUT',headers:H,body:JSON.stringify({css:css+r})});
console.log('TOTALTEXT',id,put.status);
}
})();
