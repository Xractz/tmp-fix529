(()=>{let th=[...document.querySelectorAll('#chart-id-551 thead th')];
console.log('WIDTHS',th.map(c=>c.textContent.trim().slice(0,12)+':'+c.offsetWidth+':'+getComputedStyle(c).width).join(' | '));
let t=document.querySelector('#chart-id-551 table');console.log('TABLE',t.offsetWidth,getComputedStyle(t).tableLayout);
let cg=[...document.querySelectorAll('#chart-id-551 col')];console.log('COLS',cg.length,cg.map(c=>c.style.width).join(','));})();
