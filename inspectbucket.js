(async()=>{
for(let id of[39,42]){
let d=(await(await fetch('/api/v1/dataset/'+id)).json()).result;
console.log('DS',id,d.table_name,'metrics',d.metrics.length,'cols',d.columns.length);
let m=d.metrics.find(x=>x.metric_name==='tm_a0_pct');
console.log('METRIC',JSON.stringify(m));
let a=d.metrics.find(x=>x.metric_name==='tm_a0_rp');
console.log('AMETRIC',JSON.stringify(a));
}
for(let id of[527,551,529]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
console.log('CHART',id,ch.slice_name,'ds',ch.datasource_id,ch.datasource_type,'metrics',JSON.stringify(p.metrics).slice(0,300));
console.log('PARAMKEYS',Object.keys(p).join(','));
}
for(let id of[170,177]){
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
console.log('DASH',id,d.dashboard_title,'css',d.css.length,'pos',d.position_json.length,'meta',d.json_metadata.length,'charts',JSON.stringify(d.charts));
}
})();
