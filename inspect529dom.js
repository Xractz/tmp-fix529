(()=>{let e=document.querySelector('#chart-id-529');
console.log('RECT529',e.getBoundingClientRect().toJSON(),getComputedStyle(e).display,getComputedStyle(e).overflow);
console.log('TD529',[...e.querySelectorAll('td')].map(x=>x.textContent+'|'+x.getBoundingClientRect().width+'x'+x.getBoundingClientRect().height+'|'+getComputedStyle(x).color).join(' ; '));
let p=e.parentElement;for(let i=0;i<4&&p;i++){console.log('PARENT'+i,p.className,p.getBoundingClientRect().height,getComputedStyle(p).overflow);p=p.parentElement;}
})();
