(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let q="select area,branch,min(mufnet)fm,count(distinct mufnet)n from olap_db.periode_report_hist where periode_report=(select max(periode_report) from olap_db.periode_report_hist) group by area,branch order by area,branch";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:q,runAsync:false,select_as_cta:false,queryLimit:200})});
let rows=(await r.json()).data||[];
let areas=[...new Set(rows.map(x=>x.area))];
let pos=0,branchEnds=[],areaEnds=[];
for(let a of areas){for(let x of rows.filter(y=>y.area===a)){pos+=Number(x.n)+1;branchEnds.push(pos);}pos+=1;areaEnds.push(pos);}
let d=(await(await fetch('/api/v1/dataset/42')).json()).result;
let sql=d.sql;
if(!sql.includes('branch_name')){
sql=sql.replace("mufnet_label,concat(area","mufnet_label,branch branch_name,concat(area");
sql=sql.replace("''mufnet_label,''sort_key,","''mufnet_label,''branch_name,''sort_key,");
let rp=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});
console.log('PUT42BN',rp.status,sql.length);
let d2=(await(await fetch('/api/v1/dataset/42')).json()).result;
let cols=(d2.columns||[]).map(x=>({id:x.id,column_name:x.column_name,verbose_name:x.verbose_name,type:x.type,expression:x.expression,description:x.description,filterable:x.filterable,groupby:x.groupby,is_dttm:x.is_dttm,python_date_format:x.python_date_format,advanced_data_type:x.advanced_data_type,extra:x.extra}));
if(!cols.some(x=>x.column_name==='branch_name'))cols.push({column_name:'branch_name',verbose_name:'BRANCH',type:'String',filterable:true,groupby:true,is_dttm:false});
let rc=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({columns:cols})});
console.log('COL42BN',rc.status);
}
for(let id of[551,552]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
p.page_length=500;
let rr=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('PAGE',id,rr.status);
}
let dash=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let md=JSON.parse(dash.json_metadata);
for(let f of md.native_filter_configuration||[]){
if(f.name==='Branch'){for(let t of f.targets||[])t.column={name:'branch_name'};console.log('BRANCHFILTER',JSON.stringify(f.targets));}
}
let css=dash.css;
for(let id of[551,552]){
let b='#chart-id-'+id;
css+='\n/*AREA-MUFNET2*/'+b+' tbody td:nth-child(-n+19){background:transparent!important;font-weight:400!important}';
css+=b+' th:nth-child(1),'+b+' td:nth-child(1){width:5%!important}';
css+=b+' th:nth-child(2),'+b+' td:nth-child(2){width:9%!important}';
css+=b+' th:nth-child(3),'+b+' td:nth-child(3){width:8%!important}';
for(let n=4;n<=27;n++)css+=b+' th:nth-child('+n+'),'+b+' td:nth-child('+n+'){width:3.2%!important}';
css+=b+' th:nth-child(-n+3){background:#d9d9d9!important;color:#000!important}';
css+=b+' th:nth-child(n+4):nth-child(-n+11){background:#ffc000!important;color:#000!important}';
css+=b+' th:nth-child(n+12):nth-child(-n+19){background:#2e75b6!important;color:#fff!important}';
css+=b+' th:nth-child(n+20):nth-child(-n+27){background:#d9d9d9!important;color:#000!important}';
for(let n of [...branchEnds,...areaEnds]){
let tr=b+' tbody tr:nth-child('+n+') td';
css+=tr+'{font-weight:700!important}';
css+=tr+':nth-child(-n+3){background:#d9d9d9!important}';
css+=tr+':nth-child(n+4):nth-child(-n+11){background:#ffe699!important}';
css+=tr+':nth-child(n+12):nth-child(-n+19){background:#b4c6e7!important}';
}
}
let rd=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css,json_metadata:JSON.stringify(md)})});
console.log('DASH177F',rd.status);
})();
