(async()=>{
let td=document.querySelector('#chart-id-540 tbody tr td[title]');
let tr=td.parentElement;
let cs=getComputedStyle(td,'::before');
console.log('HOVERINSPECT first',tr.rowIndex,td.textContent.trim(),td.title,'content',cs.content,'top',cs.top,'bottom',cs.bottom,'pos',cs.position,'z',cs.zIndex);
let rows=[...document.querySelectorAll('#chart-id-540 tbody tr')].slice(0,2).map(x=>x.rowIndex+':'+x.querySelectorAll('td')[1].textContent.trim());
console.log('HOVERINSPECT rows',rows.join(' ; '));
})();
(async()=>{
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
console.log('HOVERINSPECT cssfirst',css.includes('JF-HOVER-FIRSTROW'),css.slice(css.indexOf('JF-HOVER-FIRSTROW'),css.indexOf('JF-HOVER-FIRSTROW')+260));
})();
