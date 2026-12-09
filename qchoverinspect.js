(async()=>{
for(let id of[527,528,551,552,557,558,560,561]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params||'{}');
let cc=p.column_config||{};
let fmts={};
for(let k of Object.keys(cc)){let f=cc[k].d3NumberFormat;fmts[f]=(fmts[f]||0)+1}
console.log('QCHOVER chart',id,ch.slice_name,'metrics',(p.metrics||[]).length,'formats',JSON.stringify(fmts),'sample',JSON.stringify((p.metrics||[]).slice(0,2)));
}
for(let id of[39,42]){
let ds=(await(await fetch('/api/v1/dataset/'+id)).json()).result;
let pct=(ds.metrics||[]).filter(m=>/_pct$/.test(m.metric_name));
console.log('QCHOVER dataset',id,'metrics',(ds.metrics||[]).length,'pct',pct.length,'sample',JSON.stringify(pct.slice(0,2).map(m=>({n:m.metric_name,e:m.expression,f:m.d3format}))));
}
for(let id of[170,177,179,180]){
let db=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
console.log('QCHOVER dash',id,'csslen',(db.css||'').length,'hover',(db.css||'').includes('QC-HOVER'));
}
})();
