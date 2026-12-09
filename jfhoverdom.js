(async()=>{
let td=document.querySelector('#chart-id-540 tbody tr td[title]');
let tr=td.parentElement;
console.log('HOVERDOM tdmatch',td.matches('#chart-id-540 tbody tr:first-child td[title]'),'trfirst',tr===tr.parentElement.firstElementChild,'parent',tr.parentElement.tagName,'children',[...tr.parentElement.children].slice(0,3).map(x=>x.tagName).join(','));
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
for(let marker of['JF-HOVER-VALUE','JF-HOVER-VALUE2','JF-HOVER-FIRSTROW','JF-HOVER-FIRSTROW2','JF-FILTER-TOPBAR']){
console.log('HOVERDOM marker',marker,css.indexOf(marker));
}
console.log('HOVERDOM tail',css.slice(-900));
})();
