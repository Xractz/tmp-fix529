(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let map={177:[551,552],180:[560,561]};
for(let id of[177,180]){
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
let css=d.css||'';
let marker='/*QC-DIM-COLOR*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let rules=marker;
for(let ch of map[id]){
rules+='#chart-id-'+ch+' td:nth-child(1),#chart-id-'+ch+' td:nth-child(2){background:#e7e6e6!important;}';
rules+='#chart-id-'+ch+' td:nth-child(3){background:#ffffff!important;}';
}
let r=await fetch('/api/v1/dashboard/'+id,{method:'PUT',headers:H,body:JSON.stringify({css:css+rules})});
console.log('DIMCOLOR',id,r.status);
}
})();
