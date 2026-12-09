(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
css=css.split('tbody tr:not(:nth-child(9n+1)) td:nth-child(1){color:transparent!important;}').join('tbody tr:not(:nth-child(9n+5)) td:nth-child(1){color:transparent!important;}');
let marker='/*JF-CENTER*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let rules=marker;
for(let id of[539,540])rules+='#chart-id-'+id+' td:nth-child(1){text-align:center!important;vertical-align:middle!important;}';
let r=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({css:css+rules})});
console.log('JFCENTER',r.status,css.includes('9n+5'));
})();
