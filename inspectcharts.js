(async()=>{
for(let id of[527,540,529]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
console.log('CHART',id,ch.slice_name,'ds',ch.datasource_id,'viz',p.viz_type,'groupby',JSON.stringify(p.groupby),'allcol',JSON.stringify(p.all_columns),'metrics',JSON.stringify(p.metrics).slice(0,300),'order',JSON.stringify(p.order_by_cols),'totals',p.show_totals,'rowlimit',p.row_limit);
console.log('COND',id,JSON.stringify(p.conditional_formatting).slice(0,500));
console.log('COLCFG',id,JSON.stringify(p.column_config).slice(0,500));
}
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
console.log('DASH170 keys',Object.keys(d).join(','),'csslen',(d.css||'').length,'poslen',(d.position_json||'').length,'metalen',(d.json_metadata||'').length);
})();
