(async()=>{
for(let id of[527,528,551,552,557,558,560,561]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params||'{}');
console.log('QCALL chart',id,ch.slice_name,'metrics',(p.metrics||[]).length,JSON.stringify((p.metrics||[]).slice(0,3)),'totals',p.show_totals,'allow_html',p.allow_render_html,'groupby',JSON.stringify(p.groupby),'order',JSON.stringify(p.order_by_cols));
console.log('QCALL cfg',id,JSON.stringify(Object.entries(p.column_config||{}).slice(0,3)));
}
for(let id of[170,177,179,180]){
let db=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
let css=db.css||'';
let i=css.indexOf('QC-HOVER-VALUE');
console.log('QCALL dash',id,db.dashboard_title,'csslen',css.length,'hoveridx',i,css.slice(i,i+700));
}
})();
