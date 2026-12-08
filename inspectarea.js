(()=>{let rows=[...document.querySelectorAll('#chart-id-551 tbody tr')].slice(0,8);
rows.forEach((r,i)=>console.log('ROW',i,[...r.children].slice(0,5).map(c=>JSON.stringify(c.textContent.trim())).join('|')));
let th=[...document.querySelectorAll('#chart-id-551 thead th')].slice(0,6);
th.forEach((c,i)=>console.log('TH',i,c.textContent.trim(),getComputedStyle(c).display,c.offsetWidth));})();
