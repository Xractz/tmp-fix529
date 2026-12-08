(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql=await(await fetch('https://cdn.jsdelivr.net/gh/Xractz/tmp-fix529@e6b8f173f36c0847e75f315995c60fa51e6ecfd9/dataset42-area.sql')).text();
console.log('SQL42M',sql.length);
let r=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});
console.log('PUT42M',r.status);
let d=(await(await fetch('/api/v1/dataset/42')).json()).result;
let cols=(d.columns||[]).map(x=>({id:x.id,column_name:x.column_name,verbose_name:x.verbose_name,type:x.type,expression:x.expression,description:x.description,filterable:x.filterable,groupby:x.groupby,is_dttm:x.is_dttm,python_date_format:x.python_date_format,advanced_data_type:x.advanced_data_type,extra:x.extra}));
if(!cols.some(x=>x.column_name==='area_label'))cols.push({column_name:'area_label',verbose_name:'AREA REF',type:'String',filterable:true,groupby:true,is_dttm:false});
let rc=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({columns:cols})});
console.log('COL42M',rc.status,cols.length);
for(let id of[551,552]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
p.groupby=['area_label','branch_ibam'];
p.column_config=p.column_config||{};
p.column_config.area_label={customColumnName:'AREA REF'};
p.order_by_cols=['["area_label",true]','["branch_ibam",true]'];
let rr=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('MERGECH',id,rr.status);
}
let dash=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=dash.css;
let ends=[2,7,20,32,43,53,69,78,92,100,111];
for(let id of[551,552]){
css+='\n/*AREA-MERGE*/#chart-id-'+id+' tbody td:first-child{vertical-align:top}';
let nots=ends.map(n=>':not(:nth-child('+n+'))').join('');
css+='#chart-id-'+id+' tbody tr'+nots+'>td:first-child{border-bottom-color:transparent!important}';
css+='#chart-id-'+id+' tbody tr:not(:nth-child(1))'+ends.map(n=>':not(:nth-child('+(n+1)+'))').join('')+'>td:first-child{border-top-color:transparent!important}';
}
let rd=await fetch('/api/v1/dashboard/177',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('CSSMERGE',rd.status);
let re=await fetch('/api/v1/dashboard/177/datasets');
console.log('DS177M',re.status);
})();
