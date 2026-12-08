(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let dash=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=dash.css;
let ends=[2,7,20,32,43,53,69,78,92,100,111];
for(let id of[551,552]){
for(let n of ends){
let b='#chart-id-'+id+' tbody tr:nth-child('+n+') td';
css+='\n/*AREA-TOTALCOLOR*/'+b+':nth-child(-n+2){background:#d9d9d9!important}';
css+=b+':nth-child(n+3):nth-child(-n+10){background:#ffe699!important}';
css+=b+':nth-child(n+11):nth-child(-n+18){background:#b4c6e7!important}';
}
}
let r=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('COLOR177',r.status);
})();
