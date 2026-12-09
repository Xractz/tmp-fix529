(async()=>{
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
console.log('JFAMTFMT allow',p.allow_render_html);
for(let col of (p.all_columns||[]).slice(2,8))console.log('JFAMTFMT col',col.label,String(col.sqlExpression).slice(0,80));
let qc=p.query_context||ch.query_context;
console.log('JFAMTFMT qc',typeof qc,String(qc).slice(0,300));
})();
