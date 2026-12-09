(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ch=(await(await fetch('/api/v1/chart/540')).json()).result;
let p=JSON.parse(ch.params||'{}');
for(let col of p.all_columns||[]){
if(col&&col.expressionType==='SQL'&&col.sqlExpression&&!col.sqlExpression.startsWith('round(')){
col.sqlExpression='round('+col.sqlExpression+',2)';
}
}
let put=await fetch('/api/v1/chart/540',{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('HOVERROUND chart540',put.status);
for(let id of[39,40,42]){
let ds=(await(await fetch('/api/v1/dataset/'+id)).json()).result;
let s=ds.sql||'';
console.log('OSSOURCE',id,ds.table_name,'hist',s.includes('periode_report_hist'),'os2',s.includes('os2'),'div1e6',s.includes('/1000000'),'div1e9',s.includes('/1000000000'),'bucket',s.includes('bucket_dpd_proyeksi_2'));
}
let ch2=(await(await fetch('/api/v1/chart/539')).json()).result;
let p2=JSON.parse(ch2.params||'{}');
console.log('OSSOURCE chart539 datasource',p2.datasource,'order',JSON.stringify(p2.order_by_cols));
})();
