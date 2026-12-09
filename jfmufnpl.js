(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
let s=ds.sql;
console.log('JFMUF start len',s.length,'npl',s.includes('tm_npl'));
if(!s.includes('tm_npl')){
let cnt=(x)=>(s.split(x).length-1);
console.log('JFMUF counts',cnt(',flag_jf,concat'),cnt("flag_jf like 'JF_%' AND "),cnt('GROUP BY flag_jf,batch,batch_sort'));
s=s.split(',flag_jf,concat').join(",if(flag_jf='','MUF',flag_jf) flag_jf,if(flag_jf='',0,1) flag_sort,concat");
s=s.split("flag_jf like 'JF_%' AND ").join('');
s=s.split('GROUP BY flag_jf,batch,batch_sort').join("GROUP BY GROUPING SETS((flag_jf,batch,batch_sort),(batch,batch_sort)) HAVING flag_jf like 'JF_%' OR flag_jf=''");
let buckets=[['npl',"bucket_dpd_proyeksi_2>='05.' and bucket_dpd_proyeksi_2<'09.'"],['91120',"bucket_dpd_proyeksi_2 like '05.%'"],['121150',"bucket_dpd_proyeksi_2 like '06.%'"],['151180',"bucket_dpd_proyeksi_2 like '07.%'"],['180up',"bucket_dpd_proyeksi_2 like '08.%'"]];
for(let side of['tm','lm']){
let re=new RegExp("round\\(sumIf\\(ifNull\\(os2,0\\),(.+?) and bucket_dpd_proyeksi_2>='02\\.' and bucket_dpd_proyeksi_2<'05\\.'\\)/1000000\\) "+side+"_kol2",'g');
let conds=[...s.matchAll(re)].map(m=>m[1]);
console.log('JFMUF conds',side,conds.length);
let idx=0;
s=s.replace(new RegExp("round\\(sumIf\\(ifNull\\(os2,0\\),.+?\\)/1000000\\) "+side+"_tot",'g'),(whole)=>{
let cond=conds[idx++];
let add=buckets.map(b=>"round(sumIf(ifNull(os2,0),"+cond+" and "+b[1]+")/1000000) "+side+"_"+b[0]).join(',');
return add+','+whole;
});
console.log('JFMUF inserted',side,idx);
}
let bal=0;for(let ch of s){if(ch==='(')bal++;if(ch===')')bal--;}
console.log('JFMUF newlen',s.length,'bal',bal,'muf',cnt("if(flag_jf='','MUF'"));
let put=await fetch('/api/v1/dataset/40',{method:'PUT',headers:H,body:JSON.stringify({sql:s})});
console.log('JFMUF dataset put',put.status);
}
let ds2=(await(await fetch('/api/v1/dataset/40')).json()).result;
let cols=ds2.columns||[];
let names=cols.map(x=>x.column_name);
let add=['flag_sort','tm_npl','tm_91120','tm_121150','tm_151180','tm_180up','lm_npl','lm_91120','lm_121150','lm_151180','lm_180up'].filter(x=>!names.includes(x));
console.log('JFMUF cols add',add);
if(add.length){
let payload=cols.map(x=>({id:x.id,column_name:x.column_name,verbose_name:x.verbose_name,type:x.type,expression:x.expression,description:x.description,filterable:x.filterable,groupby:x.groupby,is_dttm:x.is_dttm,python_date_format:x.python_date_format,advanced_data_type:x.advanced_data_type,extra:x.extra}));
for(let n of add)payload.push({column_name:n,verbose_name:n,type:n==='flag_sort'?'INTEGER':'FLOAT',filterable:true,groupby:true,is_dttm:false});
let put=await fetch('/api/v1/dataset/40',{method:'PUT',headers:H,body:JSON.stringify({columns:payload})});
console.log('JFMUF cols put',put.status,await put.text().then(t=>t.slice(0,300)));
}
let items=[['KOL2','kol2'],['1-30','130'],['31-60','3160'],['61-90','6190'],['NPL','npl'],['91-120','91120'],['121-150','121150'],['151-180','151180'],['180 Up','180up']];
for(let id of[539,540]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
let pct=id===540;
let cols2=['flag_jf','batch'];
let cfg={'flag_jf':{customColumnName:'Flag JF'},'batch':{customColumnName:'Batch'}};
let fmt=pct?'.2%':',d';
for(let side of['TM','LM','DIFF']){
for(let it of items){
let label=side+' '+it[0];
let expr;
if(side==='DIFF')expr=pct?('tm_'+it[1]+'/nullIf(tm_tot,0)-lm_'+it[1]+'/nullIf(lm_tot,0)'):('tm_'+it[1]+'-lm_'+it[1]);
else expr=pct?(side.toLowerCase()+'_'+it[1]+'/nullIf('+side.toLowerCase()+'_tot,0)'):(side.toLowerCase()+'_'+it[1]);
cols2.push({expressionType:'SQL',label:label,sqlExpression:expr});
cfg[label]={customColumnName:label,d3NumberFormat:fmt};
}}
p.all_columns=cols2;
p.column_config=cfg;
p.order_by_cols=['["flag_sort",true]','["batch_sort",true]','["flag_jf",true]'];
p.conditional_formatting=[];
for(let it of items){
p.conditional_formatting.push({column:'DIFF '+it[0],operator:'<',targetValue:0,colorScheme:'#1b5e20'});
p.conditional_formatting.push({column:'DIFF '+it[0],operator:'>',targetValue:0,colorScheme:'#b71c1c'});
}
let put=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('JFMUF chart',id,put.status,cols2.length);
}
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
let marker='/*JF-MUF-NPL*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let r=marker;
for(let ch of[539,540]){
let at='#chart-id-'+ch+' ';
r+=at+'table{table-layout:fixed!important;width:100%!important;font-size:9px!important;}';
r+=at+'th:nth-child(1),'+at+'td:nth-child(1){width:7%!important;}';
r+=at+'th:nth-child(2),'+at+'td:nth-child(2){width:5%!important;}';
for(let i=3;i<=29;i++)r+=at+'th:nth-child('+i+'),'+at+'td:nth-child('+i+'){width:3.25%!important;}';
for(let i=1;i<=2;i++)r+=at+'th:nth-child('+i+'){background:#d9d9d9!important;color:#000!important;}';
for(let i=3;i<=11;i++)r+=at+'th:nth-child('+i+'){background:#ffc000!important;color:#000!important;}';
for(let i=12;i<=20;i++)r+=at+'th:nth-child('+i+'){background:#1f4e79!important;color:#fff!important;}';
for(let i=21;i<=29;i++)r+=at+'th:nth-child('+i+'){background:#d9d9d9!important;color:#000!important;}';
r+=at+'tbody tr:nth-child(-n+9) td{font-weight:700!important;}';
r+=at+'tbody tr:nth-child(-n+9) td:nth-child(1),'+at+'tbody tr:nth-child(-n+9) td:nth-child(2){background:#dbe5f1!important;}';
}
let put=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({css:css+r})});
console.log('JFMUF css',put.status);
})();
