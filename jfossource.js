(async()=>{
for(let id of[39,40,42]){
let ds=(await(await fetch('/api/v1/dataset/'+id)).json()).result;
let s=ds.sql||'';
console.log('OSSOURCE',id,ds.table_name,'hist',s.includes('periode_report_hist'),'os2',s.includes('os2'),'div1e6',s.includes('/1000000'),'div1e9',s.includes('/1000000000'),'bucket',s.includes('bucket_dpd_proyeksi_2'));
}
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
console.log('OSSOURCE chart539 datasource',p.datasource,'order',JSON.stringify(p.order_by_cols));
let rows=[...document.querySelectorAll('#chart-id-539 tbody tr')].slice(0,10).map(tr=>[...tr.querySelectorAll('td')].slice(0,2).map(td=>td.textContent.trim()).join('/'));
console.log('OSSOURCE amount_rows',rows.join(' ; '));
let pct=[...document.querySelectorAll('#chart-id-540 tbody tr')].slice(0,3).map(tr=>[...tr.querySelectorAll('td')].slice(0,4).map(td=>td.textContent.trim()+'|'+(td.title||'')).join('/'));
console.log('OSSOURCE pct_rows',pct.join(' ; '));
})();
