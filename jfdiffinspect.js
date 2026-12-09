(()=>{
let root=document.querySelector('#chart-id-539');
let rows=root?[...root.querySelectorAll('tbody tr')]:[];
for(let r of rows.slice(0,4)){
let tds=[...r.children];
console.log('JFDIFF',tds[1].textContent.trim(),tds.slice(20,24).map(td=>td.title+'|'+getComputedStyle(td).backgroundColor+'|'+td.className).join(' ; '));
}
})();
