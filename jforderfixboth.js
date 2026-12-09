(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let suffix=['KOL2','1-30','31-60','61-90','NPL','91-120','121-150','151-180','180 Up'];
let order=['flag_jf','batch'];
for(let p of['TM','LM','DIFF'])for(let s of suffix)order.push(p+' '+s);
function key(col){return typeof col==='string'?col:col.label}
function sortCols(cols){return [...cols].sort((a,b)=>order.indexOf(key(a))-order.indexOf(key(b)))}
for(let id of[539,540]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params||'{}');
p.all_columns=sortCols(p.all_columns||[]);
let qc=JSON.parse(p.query_context||ch.query_context||'{}');
for(let q of qc.queries||[])q.columns=sortCols(q.columns||[]);
p.query_context=JSON.stringify(qc);
let r=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p),query_context:p.query_context})});
console.log('JFAMTORDERFIX',id,r.status,p.all_columns.map(key).join(','));
}
})();
