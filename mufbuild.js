(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let q="select area,branch,min(mufnet)fm,count(distinct mufnet)n from olap_db.periode_report_hist where periode_report=(select max(periode_report) from olap_db.periode_report_hist) group by area,branch order by area,branch";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:q,runAsync:false,select_as_cta:false,queryLimit:200})});
let rows=(await r.json()).data||[];
console.log('HIERROWS',rows.length);
let areas=[...new Set(rows.map(x=>x.area))];
let firstB=areas.map(a=>rows.find(x=>x.area===a).branch);
let firstM=areas.map(a=>rows.find(x=>x.area===a).fm);
let branches=rows.map(x=>x.branch);
let fms=rows.map(x=>x.fm);
let lst=a=>'['+a.map(x=>"'"+String(x).replace(/'/g,"\\'")+"'").join(',')+']';
let nums=a=>'['+a.join(',')+']';
let d=(await(await fetch('/api/v1/dataset/42')).json()).result;
let sql=d.sql;
console.log('SQLOLD',sql.length);
let areaExpr="if(branch=transform(area,"+lst(areas)+","+lst(firstB)+",''),area,repeat(' ',transform(area,"+lst(areas)+","+nums(areas.map((_,i)=>i+1))+",0)))area_label,";
sql=sql.replace(/if\(branch=transform\(area,\[[^\]]*\],\[[^\]]*\],''\),area,repeat\(' ',transform\(area,\[[^\]]*\],\[[^\]]*\],0\)\)\)area_label,/, "if(branch=transform(area,"+lst(areas)+","+lst(firstB)+",'') AND mufnet=transform(area,"+lst(areas)+","+lst(firstM)+",''),area,repeat(' ',transform(area,"+lst(areas)+","+nums(areas.map((_,i)=>i+1))+",0)))area_label,");
let branchExpr="if(branch='','Total',if(mufnet=transform(branch,"+lst(branches)+","+lst(fms)+",''),branch,repeat(' ',transform(branch,"+lst(branches)+","+nums(branches.map((_,i)=>i+1))+",0))))branch_ibam,if(branch='',' ',if(mufnet='','Total',mufnet))mufnet_label,";
if(!sql.includes("if(branch='','Total',branch)branch_ibam,"))console.log('NOBRANCHEXPR');
sql=sql.replace("if(branch='','Total',branch)branch_ibam,",branchExpr);
sql=sql.replace("concat(area,'~',if(branch='','zzTotal',branch))sort_key","concat(area,'~',if(branch='','zzTotal',branch),'~',if(branch='','zz',if(mufnet='','zzTotal',mufnet)))sort_key");
let gsOld="GROUP BY GROUPING SETS ((x.jam_tarikan,area_cluster,area,branch,mufnet,portofolio,bank_pendanaan,occupation_group,occupation,flag_jf),(x.jam_tarikan,area,mufnet,portofolio,bank_pendanaan,occupation_group,occupation,flag_jf))";
let gsNew="GROUP BY GROUPING SETS ((x.jam_tarikan,area_cluster,area,branch,mufnet,portofolio,bank_pendanaan,occupation_group,occupation,flag_jf),(x.jam_tarikan,area,branch,portofolio,bank_pendanaan,occupation_group,occupation,flag_jf),(x.jam_tarikan,area,portofolio,bank_pendanaan,occupation_group,occupation,flag_jf))";
if(!sql.includes(gsOld))console.log('NOGS',sql.slice(sql.indexOf('GROUP BY GROUPING'),sql.indexOf('GROUP BY GROUPING')+320));
sql=sql.replace(gsOld,gsNew);
sql=sql.replace("''branch_ibam,''sort_key,","''branch_ibam,''mufnet_label,''sort_key,");
console.log('SQLNEW',sql.length,'mufnet_label',(sql.match(/mufnet_label/g)||[]).length);
let rp=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});
console.log('PUT42H',rp.status);
let d2=(await(await fetch('/api/v1/dataset/42')).json()).result;
let cols=(d2.columns||[]).map(x=>({id:x.id,column_name:x.column_name,verbose_name:x.verbose_name,type:x.type,expression:x.expression,description:x.description,filterable:x.filterable,groupby:x.groupby,is_dttm:x.is_dttm,python_date_format:x.python_date_format,advanced_data_type:x.advanced_data_type,extra:x.extra}));
if(!cols.some(x=>x.column_name==='mufnet_label'))cols.push({column_name:'mufnet_label',verbose_name:'MUFNET',type:'String',filterable:true,groupby:true,is_dttm:false});
let rc=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({columns:cols})});
console.log('COL42H',rc.status,cols.length);
for(let id of[551,552]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
p.groupby=['area_label','branch_ibam','mufnet_label'];
p.column_config=p.column_config||{};
p.column_config.area_label={customColumnName:'AREA REF'};
p.column_config.branch_ibam={customColumnName:'BRANCH_IBAM_REFERRAL'};
p.column_config.mufnet_label={customColumnName:'MUFNET'};
p.order_by_cols=['["area_label",true]','["branch_ibam",true]','["mufnet_label",true]'];
let rr=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('HIERCH',id,rr.status);
}
let pos=0,branchEnds=[],areaEnds=[];
for(let a of areas){
for(let x of rows.filter(y=>y.area===a)){pos+=Number(x.n)+1;branchEnds.push(pos);}
pos+=1;areaEnds.push(pos);
}
console.log('TOTALROWS',pos,'branchEnds',branchEnds.length,'areaEnds',areaEnds.join(','));
let dash=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=dash.css;
for(let id of[551,552]){
let b='#chart-id-'+id;
css+='\n/*AREA-MUFNET*/'+b+' table{table-layout:fixed!important;width:100%!important}';
css+=b+' th:nth-child(1),'+b+' td:nth-child(1){width:6%!important}';
css+=b+' th:nth-child(2),'+b+' td:nth-child(2){width:10%!important;text-align:left!important}';
css+=b+' th:nth-child(3),'+b+' td:nth-child(3){width:9%!important;text-align:left!important}';
for(let n=4;n<=27;n++)css+=b+' th:nth-child('+n+'),'+b+' td:nth-child('+n+'){width:3.125%!important}';
css+=b+' th:nth-child(28),'+b+' td:nth-child(28){display:none!important}';
css+=b+' th:nth-child(-n+3){background:#d9d9d9!important;color:#000!important}';
css+=b+' th:nth-child(n+4):nth-child(-n+11){background:#ffc000!important;color:#000!important}';
css+=b+' th:nth-child(n+12):nth-child(-n+19){background:#2e75b6!important;color:#fff!important}';
css+=b+' th:nth-child(n+20):nth-child(-n+27){background:#d9d9d9!important;color:#000!important}';
let allEnds=[...branchEnds,...areaEnds];
for(let n of allEnds){
let tr=b+' tbody tr:nth-child('+n+') td';
css+=tr+'{font-weight:700!important}';
css+=tr+':nth-child(-n+3){background:#d9d9d9!important}';
css+=tr+':nth-child(n+4):nth-child(-n+11){background:#ffe699!important}';
css+=tr+':nth-child(n+12):nth-child(-n+19){background:#b4c6e7!important}';
}
let notArea=areaEnds.map(n=>':not(:nth-child('+n+'))').join('');
css+=b+' tbody tr'+notArea+'>td:nth-child(1){border-bottom-color:transparent!important}';
let notBranch=allEnds.map(n=>':not(:nth-child('+n+'))').join('');
css+=b+' tbody tr'+notBranch+'>td:nth-child(2){border-bottom-color:transparent!important}';
}
let pj=JSON.parse(dash.position_json);
let walk=o=>{if(o&&typeof o==='object'){if(o.meta&&(o.meta.chartId===551||o.meta.chartId===552))o.meta.height=320;for(let k in o)walk(o[k]);}};
walk(pj);
let rd=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css,position_json:JSON.stringify(pj)})});
console.log('DASH177H',rd.status);
let re=await fetch('/api/v1/dashboard/177/datasets');
console.log('DS177H',re.status);
})();
