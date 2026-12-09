(async()=>{
for(let id of[539,540]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params||'{}');
let qc=ch.query_context?JSON.parse(ch.query_context):null;
let q=qc&&qc.queries&&qc.queries[0]||{};
console.log('ORDERINSPECT',id,ch.slice_name,'params_order',JSON.stringify(p.order_by_cols),'sort_by',JSON.stringify(p.sort_by_metric),'order_desc',p.order_desc,'query_orderby',JSON.stringify(q.orderby),'row_limit',p.row_limit,q.row_limit,'page_length',p.page_length);
}
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
console.log('ORDERINSPECT dataset40 sql_len',(ds.sql||'').length);
})();
