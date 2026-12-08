(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let q="select area,branch,min(mufnet)fm,count(distinct mufnet)n from olap_db.periode_report_hist where periode_report=(select max(periode_report) from olap_db.periode_report_hist) group by area,branch order by area,branch";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:q,runAsync:false,select_as_cta:false,queryLimit:200})});
let rows=(await r.json()).data||[];
let areas=[...new Set(rows.map(x=>x.area))];
let pos=0,branchEnds=[],areaEnds=[];
for(let a of areas){for(let x of rows.filter(y=>y.area===a)){pos+=Number(x.n)+1;branchEnds.push(pos);}pos+=1;areaEnds.push(pos);}
let dash=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=dash.css.split('\n').filter(l=>!l.includes('AREA-TOTALBOLD')&&!l.includes('AREA-TOTALCOLOR')&&!l.includes('AREA-MERGE')).join('\n');
console.log('CSSSTRIP',dash.css.length,css.length);
for(let id of[551,552]){
let b='#chart-id-'+id;
css+='\n/*AREA-MUFNET3*/'+b+' th:nth-child(1):nth-child(1),'+b+' th:nth-child(2):nth-child(2),'+b+' th:nth-child(3):nth-child(3){background:#d9d9d9!important;color:#000!important}';
for(let n=4;n<=11;n++)css+=b+' th:nth-child('+n+'):nth-child('+n+'){background:#ffc000!important;color:#000!important}';
for(let n=12;n<=19;n++)css+=b+' th:nth-child('+n+'):nth-child('+n+'){background:#2e75b6!important;color:#fff!important}';
for(let n=20;n<=27;n++)css+=b+' th:nth-child('+n+'):nth-child('+n+'){background:#d9d9d9!important;color:#000!important}';
css+=b+' th:nth-child(2),'+b+' td:nth-child(2){width:8.5%!important}';
css+=b+' th:nth-child(3),'+b+' td:nth-child(3){width:7.5%!important}';
for(let n=4;n<=27;n++)css+=b+' th:nth-child('+n+'),'+b+' td:nth-child('+n+'){width:3.05%!important}';
for(let n of [...branchEnds,...areaEnds]){
let tr=b+' tbody tr:nth-child('+n+') td';
css+=tr+'{font-weight:700!important}';
css+=tr+':nth-child(-n+3){background:#d9d9d9!important}';
css+=tr+':nth-child(n+4):nth-child(-n+11){background:#ffe699!important}';
css+=tr+':nth-child(n+12):nth-child(-n+19){background:#b4c6e7!important}';
}
let notArea=areaEnds.map(n=>':not(:nth-child('+n+'))').join('');
css+=b+' tbody tr'+notArea+'>td:nth-child(1){border-bottom-color:transparent!important}';
let notBranch=[...branchEnds,...areaEnds].map(n=>':not(:nth-child('+n+'))').join('');
css+=b+' tbody tr'+notBranch+'>td:nth-child(2){border-bottom-color:transparent!important}';
}
let rd=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('DASH177F2',rd.status);
})();
