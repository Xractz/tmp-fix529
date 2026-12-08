(async()=>{
let r=await fetch('/api/v1/dashboard/176/datasets');let j=await r.json();
console.log('DS176',JSON.stringify(j).slice(0,800));
let ids=(j.result||[]).map(d=>d.id);
for(let id of ids.concat([39])){
let d=(await(await fetch('/api/v1/dataset/'+id)).json()).result;
console.log('CMP',id,d.table_name,'sql?',!!d.sql,'schema',d.schema,'catalog',d.catalog,'extra',JSON.stringify(d.extra),'cols',(d.columns||[]).length,'metrics',(d.metrics||[]).length,'main_dttm',d.main_dttm_col,'offset',d.offset,'fetch',d.fetch_values_predicate);
}
})();
