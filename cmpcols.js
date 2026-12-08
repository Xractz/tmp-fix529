(async()=>{
for(let id of[6,39,40,42]){
let d=(await(await fetch('/api/v1/dataset/'+id)).json()).result;
let types={};for(let c of d.columns||[])types[JSON.stringify(c.type)]=1;
console.log('TYPES',id,Object.keys(types).join(' '));
for(let c of d.columns||[])if(c.advanced_data_type||c.python_date_format||c.expression)console.log('COLX',id,c.column_name,c.advanced_data_type,c.python_date_format,JSON.stringify(c.expression).slice(0,80));
for(let m of d.metrics||[])if(Array.isArray(m.warning_text)||Array.isArray(m.d3format)||Array.isArray(m.verbose_name)||Array.isArray(m.expression))console.log('METBAD',id,m.metric_name,JSON.stringify(m).slice(0,300));
}
})();
