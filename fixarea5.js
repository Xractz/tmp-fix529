(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql=await(await fetch('https://cdn.jsdelivr.net/gh/Xractz/tmp-fix529@1ff7732c0895a58c6435cd98d6133208b1c31423/dataset42-area.sql')).text();
let ds=(await(await fetch('/api/v1/dataset/42')).json()).result;
console.log('SQL42',sql.length,ds.sql.length);
if(sql.length!==6717||ds.sql.length!==6712)return;
let r=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});
console.log('PUT42',r.status);
let cols=ds.columns.map(x=>({id:x.id,column_name:x.column_name,verbose_name:x.verbose_name,type:x.type,expression:x.expression,description:x.description,filterable:x.filterable,groupby:x.groupby,is_dttm:x.is_dttm,python_date_format:x.python_date_format,advanced_data_type:x.advanced_data_type,extra:x.extra}));
if(!cols.some(x=>x.column_name==='branch_ibam'))cols.push({column_name:'branch_ibam',verbose_name:'branch_ibam',type:'STRING',filterable:true,groupby:true,is_dttm:false});
let rc=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({columns:cols})});
console.log('COLS42',rc.status);
for(let id of[551,552]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
p.groupby=['area','branch_ibam','sort_key'];
p.column_config=p.column_config||{};delete p.column_config.branch;
p.column_config.branch_ibam={customColumnName:'BRANCH_IBAM_REFERRAL'};
let rr=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('BRANCHIBAM',id,rr.status);
}
let d=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let md=JSON.parse(d.json_metadata||'{}');
(md.native_filter_configuration||[]).forEach(f=>{(f.targets||[]).forEach(t=>{if(t.column&&t.column.name==='branch')t.column.name='branch_ibam';});});
let css=d.css;
for(let id of[551,552]){
css+='\n/*AREA-WIDTH*/#chart-id-'+id+' th:nth-child(3),#chart-id-'+id+' td:nth-child(3){width:0!important;display:none!important}';
css+='#chart-id-'+id+' th:nth-child(n+4),#chart-id-'+id+' td:nth-child(n+4){width:3.416%!important}';
}
let rd=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css,json_metadata:JSON.stringify(md)})});
console.log('DASH177',rd.status);
})();
