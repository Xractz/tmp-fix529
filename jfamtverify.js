(async()=>{
let rows=[...document.querySelectorAll('#chart-id-539 tbody tr')].slice(0,2);
for(let tr of rows){
let tds=[...tr.querySelectorAll('td')];
console.log('AMTVERIFY row',tds[1].textContent.trim(),'tmkol2',tds[2].textContent.trim(),'title',tds[2].title,'tm130title',tds[3].title,'diffkol2',tds[20].textContent.trim(),'difftitle',tds[20].title,'diffclass',tds[20].className);
}
let pct=document.querySelector('#chart-id-540 tbody tr td[title]');
console.log('AMTVERIFY pctfirst',pct.textContent.trim(),pct.title);
})();
