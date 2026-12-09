(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
let start=css.indexOf('/*JF-ALIGN-MERGE*/');
if(start>=0)css=css.slice(0,start);
let rules='/*JF-ALIGN-MERGE*/';
for(let id of[539,540]){
rules+='#chart-id-'+id+' table{table-layout:fixed!important;width:100%!important;}';
rules+='#chart-id-'+id+' th:nth-child(1),#chart-id-'+id+' td:nth-child(1){width:9%!important;}';
rules+='#chart-id-'+id+' th:nth-child(2),#chart-id-'+id+' td:nth-child(2){width:7%!important;}';
for(let i=3;i<=14;i++)rules+='#chart-id-'+id+' th:nth-child('+i+'),#chart-id-'+id+' td:nth-child('+i+'){width:7%!important;}';
rules+='#chart-id-'+id+' tbody tr:not(:nth-child(9n+1)) td:nth-child(1){color:transparent!important;}';
rules+='#chart-id-'+id+' tbody tr:not(:nth-child(9n)) td:nth-child(1){border-bottom-color:transparent!important;}';
rules+='#chart-id-'+id+' tbody tr:not(:nth-child(9n+1)) td:nth-child(1){border-top-color:transparent!important;}';
}
let r=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({css:css+rules})});
console.log('JFFIXCSS',r.status,(css+rules).length);
})();
