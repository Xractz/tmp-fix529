(async()=>{
for(let id of[539,540]){
let tds=[...document.querySelectorAll('#chart-id-'+id+' tbody td')];
let titled=tds.filter(td=>td.title);
console.log('HOVERINSPECT',id,'tds',tds.length,'titled',titled.length,'sample',tds.slice(2,5).map(td=>td.textContent.trim()+'|title='+(td.title||'')).join(' ; '));
}
})();
