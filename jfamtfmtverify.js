(()=>{
let root=document.querySelector('#chart-id-539');
let spans=root?[...root.querySelectorAll('span.amtv')]:[];
let rows=root?[...root.querySelectorAll('tbody tr')]:[];
let sample=rows[2]?[...rows[2].children].slice(2,5).concat([...rows[2].children].slice(11,14),[...rows[2].children].slice(20,23)).map(td=>td.textContent.trim()+'|'+(td.querySelector('span')?td.querySelector('span').title:'')+'|'+getComputedStyle(td).backgroundColor):[];
console.log('JFAMTFMTDOM spans',spans.length,'titled',spans.filter(s=>s.title).length,'sample',sample.join(' ; '));
})();
