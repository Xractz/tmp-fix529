(async()=>{
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
for(let col of p.all_columns||[])if(col&&col.label&&col.label.includes('KOL2'))console.log('JFAMTKOL',col.label,String(col.sqlExpression).slice(0,120));
console.log('JFAMT fields',Object.keys(ch).join(','));
})();
