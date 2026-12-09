(()=>{
let root=document.querySelector('#chart-id-539');
let heads=root?[...root.querySelectorAll('thead th')].map(th=>th.textContent.trim()):[];
let row=root?root.querySelector('tbody tr'):null;
let cells=row?[...row.children].map(td=>td.textContent.trim()):[];
let diff=row?[...row.children].slice(20,29).map(td=>td.textContent.trim()+'|'+getComputedStyle(td).backgroundColor):[];
console.log('JFAMTORDER heads',heads.join(',')); 
console.log('JFAMTORDER row',cells.join(','));
console.log('JFAMTDIFF',diff.join(' ; '));
})();
