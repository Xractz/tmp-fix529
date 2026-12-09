(async()=>{
for(let id of[539,540]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params||'{}');
let qc=JSON.parse(p.query_context||ch.query_context||'{}');
let q=(qc.queries||[])[0]||{};
console.log('JFBUG chart',id,'order_by_cols',JSON.stringify(p.order_by_cols),'order_desc',p.order_desc,'row_limit',p.row_limit,'qc_orderby',JSON.stringify(q.orderby),'qc_row_limit',q.row_limit,'allow_html',p.allow_render_html);
console.log('JFBUG cols',id,(p.all_columns||[]).map(x=>typeof x==='string'?x:x.label).join(','));
}
let db=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=db.css||'';
for(let marker of['JF-HOVER-VALUE','JF-HOVER-VALUE2','JF-HOVER-FIRSTROW3','JF-AMT-FMT']){
let i=css.indexOf(marker);
console.log('JFBUG css',marker,i,css.slice(i,i+500));
}
for(let id of[539,540]){
let root=document.querySelector('#chart-id-'+id);
let rows=root?[...root.querySelectorAll('tbody tr')]:[];
console.log('JFBUG dom',id,'rows',rows.length,'seq',rows.slice(0,12).map(r=>r.children[0].textContent.trim()+'/'+r.children[1].textContent.trim()).join(' '));
let td=root?root.querySelector('tbody tr td:nth-child(3)'):null;
let span=td?td.querySelector('span'):null;
console.log('JFBUG cell',id,td?td.textContent.trim()+'|title='+td.title+'|overflow='+getComputedStyle(td).overflow+'|pos='+getComputedStyle(td).position:'none',span?'span='+span.outerHTML.slice(0,120):'nospan');
}
})();
