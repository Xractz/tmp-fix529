(async()=>{
for(let id of[6,39,40,42]){
let d=(await(await fetch('/api/v1/dataset/'+id)).json()).result;
let types={};for(let c of d.columns||[])types[JSON.stringify(c.type)]=1;
console.log('TYPES',id,Object.keys(types).join(' '));
for(let c of d.columns||[])if(c.advanced_data_type||c.python_date_format||c.expression)console.log('COLX',id,c.column_name,c.advanced_data_type,c.python_date_format,JSON.stringify(c.expression).slice(0,80));
for(let m of d.metrics||[])console.log('MET',id,m.metric_name,'warn',JSON.stringify(m.warning_text),'d3',m.d3format,'verb',m.verbose_name);
}
})();
