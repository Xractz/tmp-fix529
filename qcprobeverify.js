(()=>{
let root=document.querySelector('#chart-id-528');
let rows=root?[...root.querySelectorAll('tbody tr')]:[];
let first=rows[0]?rows[0].children[1]:null;
let foot=root?root.querySelector('tfoot tr'):null;
console.log('QCPROBE dom rows',rows.length,'first',first?first.textContent.trim()+'|'+first.innerHTML.slice(0,120):'none');
console.log('QCPROBE foot',foot?[...foot.children].slice(0,4).map(td=>td.textContent.trim()).join('|'):'none');
})();
