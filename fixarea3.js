(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql=await(await fetch('https://cdn.jsdelivr.net/gh/Xractz/tmp-fix529@cb59e986fc2cbe18411a084d0270b3e333827596/dataset42-area.sql')).text();
let ds=(await(await fetch('/api/v1/dataset/42')).json()).result;
console.log('SQL42',sql.length,ds.sql.length);
if(sql.length!==6665||ds.sql.length!==6652)return;
let r=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});
console.log('PUT42',r.status);
for(let id of[551,552]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);delete p.sort_by_metric;delete p.timeseries_limit_metric;
p.order_by_cols=[['area',true],['branch',true]];p.order_desc=false;
let rr=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('SORT',id,rr.status);
}
let d=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=d.css+'\n/*AREA-HDR*/#chart-id-551 thead th:nth-child(1):nth-child(1),#chart-id-551 thead th:nth-child(2):nth-child(2),#chart-id-552 thead th:nth-child(1):nth-child(1),#chart-id-552 thead th:nth-child(2):nth-child(2){background:#d9d9d9!important;color:#000!important}';
let rd=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('CSS177',rd.status);
})();
