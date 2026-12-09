(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="select format('{0:,.0f}',26719612) a, formatReadableQuantity(26719612) b, toString(26719612) c";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:10})});
console.log('AMTFMT sqlstatus',r.status);
let j=await r.json();
console.log('AMTFMT sqlresult',JSON.stringify(j.data||j).slice(0,500));
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
console.log('AMTFMT cols',JSON.stringify((p.all_columns||[]).slice(0,8)).slice(0,900));
console.log('AMTFMT config',JSON.stringify(p.column_config||{}).slice(0,700));
console.log('AMTFMT cond',JSON.stringify((p.conditional_formatting||[]).slice(0,2)).slice(0,700));
})();
