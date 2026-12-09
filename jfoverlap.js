(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
let s=ds.sql;
s=s.split("if(ifNull(flag_jf,'')='','MUF',flag_jf) flag_jf").join("if(isNull(flag_jf),'MUF',flag_jf) flag_jf");
s=s.split("if(ifNull(flag_jf,'')='',0,1) flag_sort").join("if(isNull(flag_jf),0,1) flag_sort");
s=s.split("if(ifNull(flag_jf,'')='','MUF',flag_jf)='MUF'").join("if(isNull(flag_jf),'MUF',flag_jf)='MUF'");
console.log('OVERLAP sql',ds.sql.length,s.length);
let put=await fetch('/api/v1/dataset/40',{method:'PUT',headers:H,body:JSON.stringify({sql:s})});
console.log('OVERLAP sql put',put.status);
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
let marker='/*JF-NO-OVERLAP*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let r=marker;
for(let ch of[539,540]){
let at='#chart-id-'+ch+' ';
r+=at+'table{table-layout:fixed!important;width:100%!important;}';
r+=at+'th,'+at+'td{overflow:hidden!important;text-overflow:clip!important;white-space:nowrap!important;padding-left:1px!important;padding-right:1px!important;}';
r+=at+'th:nth-child(1),'+at+'td:nth-child(1){width:6%!important;}';
r+=at+'th:nth-child(2),'+at+'td:nth-child(2){width:4%!important;}';
for(let i=3;i<=29;i++)r+=at+'th:nth-child('+i+'),'+at+'td:nth-child('+i+'){width:3.33%!important;}';
}
r+='#chart-id-539 table{font-size:7.5px!important;}#chart-id-540 table{font-size:8.5px!important;}';
put=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({css:css+r})});
console.log('OVERLAP css put',put.status);
})();
