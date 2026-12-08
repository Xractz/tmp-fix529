(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let id of[527,528,529,539,540,551,552,553]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
console.log('OBC',id,JSON.stringify(p.order_by_cols),'qc',!!ch.query_context);
if(Array.isArray(p.order_by_cols)){
p.order_by_cols=p.order_by_cols.map(x=>Array.isArray(x)?JSON.stringify(x):x);
let r=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('FIXOBC',id,r.status,JSON.stringify(p.order_by_cols));
}
}
for(let id of[170,173,177]){
let r=await fetch('/api/v1/dashboard/'+id+'/datasets');
console.log('DSFIX',id,r.status,(await r.text()).slice(0,120));
}
let sql="select area,min(branch)fb from olap_db.periode_report_hist where periode_report=(select max(periode_report) from olap_db.periode_report_hist) group by area order by area";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:100})});
let j=await r.json();
console.log('FIRSTBR',r.status,JSON.stringify(j.data||j).slice(0,1200));
})();
