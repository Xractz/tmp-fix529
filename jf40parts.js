(async()=>{
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
let s=ds.sql;
for(let i=0;i<s.length;i+=700)console.log('PART'+i,s.slice(i,i+700));
let ch=(await(await fetch('/api/v1/chart/540')).json()).result;
let p=JSON.parse(ch.params);
console.log('P540 keys',Object.keys(p));
console.log('P540 all_columns',JSON.stringify(p.all_columns));
console.log('P540 column_config',JSON.stringify(p.column_config));
console.log('P540 order',JSON.stringify(p.order_by_cols),p.page_length,p.row_limit);
console.log('P540 cf',JSON.stringify(p.conditional_formatting));
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
console.log('D173 csslen',(d.css||'').length);
console.log('D173 css tail',(d.css||'').slice(-2500));
})();
