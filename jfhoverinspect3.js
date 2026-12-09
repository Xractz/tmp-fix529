(async()=>{
let td=document.querySelector('#chart-id-540 tbody tr td[title]');
let tr=td.parentElement;
let cs=getComputedStyle(td,'::before');
console.log('HOVERINSPECT first',tr.rowIndex,td.textContent.trim(),td.title,'content',cs.content,'top',cs.top,'bottom',cs.bottom,'pos',cs.position,'z',cs.zIndex);
let rows=[...document.querySelectorAll('#chart-id-540 tbody tr')].slice(0,2).map(x=>x.rowIndex+':'+x.querySelectorAll('td')[1].textContent.trim());
console.log('HOVERINSPECT rows',rows.join(' ; '));
})();
