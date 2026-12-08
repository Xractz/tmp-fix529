(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let id of[551,552]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
p.column_config.branch_ibam={customColumnName:'BRANCH'};
let r=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('BRANCHNAME',id,r.status);
}
let findCls=n=>{let td=[...document.querySelectorAll('#chart-id-551 tbody td:nth-child('+n+')')].find(x=>x.textContent.trim()==='Total');return td?[...td.classList].find(x=>x.startsWith('superset-')&&x!=='superset-pkxi2o'):null;};
let cm=findCls(3),cb=findCls(2);
console.log('TOTALCLS',cm,cb);
let dash=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=dash.css;
for(let id of[551,552]){
let b='#chart-id-'+id;
css+='\n/*AREA-TOTALHAS*/'+b+' table{table-layout:fixed!important;width:100%!important;font-size:9px!important}';
css+=b+' th,'+b+' td{box-sizing:border-box!important;border:1px solid #000!important;padding:2px!important;overflow:hidden!important;white-space:nowrap!important}';
css+=b+' th:nth-child(1),'+b+' td:nth-child(1){width:5%!important}';
css+=b+' th:nth-child(2),'+b+' td:nth-child(2){width:9%!important;text-align:left!important}';
css+=b+' th:nth-child(3),'+b+' td:nth-child(3){width:8%!important;text-align:left!important}';
for(let n=4;n<=27;n++)css+=b+' th:nth-child('+n+'),'+b+' td:nth-child('+n+'){width:3.2%!important;text-align:center!important}';
css+=b+' th:nth-child(28),'+b+' td:nth-child(28){display:none!important}';
for(let n=1;n<=3;n++)css+=b+' thead th:nth-child('+n+'):nth-child('+n+'):nth-child('+n+'){background:#d9d9d9!important;color:#000!important}';
for(let n=4;n<=11;n++)css+=b+' thead th:nth-child('+n+'):nth-child('+n+'):nth-child('+n+'){background:#ffc000!important;color:#000!important}';
for(let n=12;n<=19;n++)css+=b+' thead th:nth-child('+n+'):nth-child('+n+'):nth-child('+n+'){background:#2e75b6!important;color:#fff!important}';
for(let n=20;n<=27;n++)css+=b+' thead th:nth-child('+n+'):nth-child('+n+'):nth-child('+n+'){background:#d9d9d9!important;color:#000!important}';
let sels=[];
if(cm)sels.push(b+' tbody tr:has(>td:nth-child(3).'+cm+')');
if(cb)sels.push(b+' tbody tr:has(>td:nth-child(2).'+cb+')');
for(let s of sels){
css+=s+'>td{font-weight:700!important}';
css+=s+'>td:nth-child(-n+3){background:#d9d9d9!important}';
css+=s+'>td:nth-child(n+4):nth-child(-n+11){background:#ffe699!important}';
css+=s+'>td:nth-child(n+12):nth-child(-n+19){background:#b4c6e7!important}';
}
if(cb)css+=b+' tbody tr:not(:has(>td:nth-child(2).'+cb+'))>td:nth-child(1){border-bottom-color:transparent!important}';
if(cm&&cb)css+=b+' tbody tr:not(:has(>td:nth-child(3).'+cm+')):not(:has(>td:nth-child(2).'+cb+'))>td:nth-child(2){border-bottom-color:transparent!important}';
}
let r=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('DASH177HAS',r.status);
})();
