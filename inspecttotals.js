(()=>{let rows=[...document.querySelectorAll('#chart-id-528 tr')];
let tr=rows.find(r=>r.textContent.includes('Grand Total'));
console.log('TOTALSROW',tr.parentElement.tagName,tr.className);
[...tr.children].slice(17).forEach((td,i)=>{
let b=getComputedStyle(td,'::before');
console.log('TOT',18+i,td.textContent.trim(),getComputedStyle(td).backgroundColor,b.content,b.color,td.className);});
let d=[...document.querySelectorAll('#chart-id-527 tr')].find(r=>r.textContent.includes('Grand Total'));
console.log('PCTROW',d.parentElement.tagName);
[...d.children].slice(17).forEach((td,i)=>{
let b=getComputedStyle(td,'::before');
console.log('PCT',18+i,td.textContent.trim(),getComputedStyle(td).backgroundColor,b.content,b.color);});
})();
