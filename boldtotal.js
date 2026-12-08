(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let dash=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=dash.css;
let ends=[2,7,20,32,43,53,69,78,92,100,111];
for(let id of[551,552]){
for(let n of ends)css+='\n/*AREA-TOTALBOLD*/#chart-id-'+id+' tbody tr:nth-child('+n+') td{font-weight:700!important}';
}
let r=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('BOLD177',r.status);
})();
