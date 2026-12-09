(async()=>{
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
console.log('JFAMT keys',Object.keys(p).join(','));
console.log('JFAMT allow',p.allow_html,p.allowHtml,p.html,p.show_cell_bars);
console.log('JFAMT cols',JSON.stringify((p.all_columns||[]).slice(0,5)));
console.log('JFAMT cf',JSON.stringify((p.conditional_formatting||[]).slice(0,3)));
console.log('JFAMT colcfg',JSON.stringify(Object.entries(p.column_config||{}).slice(0,3)));
let db=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=db.css||'';
let i=css.indexOf('JF-HOVER-VALUE');
console.log('JFAMT css',css.slice(i,i+900));
})();
