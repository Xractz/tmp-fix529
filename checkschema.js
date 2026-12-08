(async()=>{
for(let id of[39,40,41,42]){
let d=(await(await fetch('/api/v1/dataset/'+id)).json()).result;
console.log('DS',id,d.table_name,'schema=',JSON.stringify(d.schema),'extra=',JSON.stringify(d.extra).slice(0,200));
let bad=(d.columns||[]).filter(c=>typeof c.type!=='string'||Array.isArray(c.extra));
console.log('COLS',id,(d.columns||[]).length,'bad',JSON.stringify(bad).slice(0,400));
let bm=(d.metrics||[]).filter(m=>Array.isArray(m.extra)||typeof m.metric_name!=='string');
console.log('METRICS',id,(d.metrics||[]).length,'bad',JSON.stringify(bm).slice(0,300));
}
})();
