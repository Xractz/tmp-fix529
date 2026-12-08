(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let dash=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=dash.css;
for(let id of[551,552]){
let b='#chart-id-'+id;
css+='\n/*AREA-MUFNET4*/'+b+' table{width:99%!important;font-size:8.5px!important}';
for(let n=1;n<=3;n++)css+=b+' thead th:nth-child('+n+'):nth-child('+n+'):nth-child('+n+'){background:#d9d9d9!important;color:#000!important}';
for(let n=4;n<=11;n++)css+=b+' thead th:nth-child('+n+'):nth-child('+n+'):nth-child('+n+'){background:#ffc000!important;color:#000!important}';
for(let n=12;n<=19;n++)css+=b+' thead th:nth-child('+n+'):nth-child('+n+'):nth-child('+n+'){background:#2e75b6!important;color:#fff!important}';
for(let n=20;n<=27;n++)css+=b+' thead th:nth-child('+n+'):nth-child('+n+'):nth-child('+n+'){background:#d9d9d9!important;color:#000!important}';
}
let r=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('DASH177F3',r.status);
})();
