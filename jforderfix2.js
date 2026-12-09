(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
let qc=ch.query_context?JSON.parse(ch.query_context):null;
p.order_by_cols=['["flag_sort",true]','["flag_jf",true]','["batch_sort",true]'];
p.order_desc=false;
p.row_limit=500;
let body={params:JSON.stringify(p)};
if(qc&&qc.queries&&qc.queries[0]){
qc.queries[0].orderby=[['flag_sort',true],['flag_jf',true],['batch_sort',true]];
qc.queries[0].row_limit=500;
body.query_context=JSON.stringify(qc);
}
let put=await fetch('/api/v1/chart/539',{method:'PUT',headers:H,body:JSON.stringify(body)});
console.log('ORDERFIX2 put',put.status,'qc',!!body.query_context);
})();
