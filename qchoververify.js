(()=>{
for(let id of[527,528]){
let cells=[...document.querySelectorAll('#chart-id-'+id+' tbody td[title]')];
let first=cells.find(td=>td.cellIndex===1);
console.log('QCHOVERDOM',id,'titled',cells.length,'first',first?first.textContent.trim():'none','title',first?first.title:'none');
}
let td=document.querySelector('#chart-id-527 tbody td[title]');
console.log('QCHOVERDOM pctAfter',td?getComputedStyle(td,'::after').content:'none');
let foot=[...document.querySelectorAll('#chart-id-527 tfoot td')];
console.log('QCHOVERDOM foot',foot.slice(0,3).map(td=>td.textContent.trim()).join('|'));
})();
