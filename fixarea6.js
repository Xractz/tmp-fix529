(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=d.css;
for(let id of[551,552]){
css+='\n/*AREA-W4*/#chart-id-'+id+' table th:nth-child(4):nth-child(4):nth-child(4),#chart-id-'+id+' table td:nth-child(4):nth-child(4):nth-child(4){width:3.416%!important;min-width:3.416%!important}';
}
let rd=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('CSS177',rd.status,css.length);
})();
