(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let src=(await(await fetch('/api/v1/chart/540')).json()).result;
let sp=JSON.parse(src.params||'{}');
let sqc=JSON.parse(src.query_context||'{}');
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
let qc=JSON.parse(ch.query_context||'{}');
p.order_by_cols=sp.order_by_cols;
p.order_desc=false;
p.row_limit=500;
if(qc.queries&&qc.queries[0]){
qc.queries[0].orderby=sqc.queries[0].orderby;
qc.queries[0].row_limit=500;
}
let put=await fetch('/api/v1/chart/539',{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p),query_context:JSON.stringify(qc)})});
console.log('ORDERFIX put',put.status,'order',JSON.stringify(p.order_by_cols),'query_orderby',JSON.stringify(qc.queries[0].orderby));
})();
