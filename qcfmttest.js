(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let queries=[
"select format('{0:#,##0}',1234567) v",
"select format('{0:,d}',1234567) v",
"select arrayMap(v->concat('<span title=\"',toString(v),'\">',toString(v),'</span>'),[round(sum(x),0)])[1] v from (select 1234.6 x union all select 2000 x)",
"select concat('<span title=\"',toString(round(sum(x),0)),'\">x</span>') v from (select 1234.6 x)"
];
for(let sql of queries){
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:10})});
let j=await r.json().catch(()=>({}));
console.log('QCFMT',r.status,sql.slice(0,40),JSON.stringify(j.data||j.error||j).slice(0,200));
}
})();
