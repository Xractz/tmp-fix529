(()=>{let t=[...document.querySelectorAll('#chart-id-528 tbody td')];
let m={};t.forEach((e,i)=>{if(i%25>=17){let k=e.className+'|'+getComputedStyle(e).backgroundColor;m[k]=(m[k]||0)+1}});
console.log('CLASSES528',JSON.stringify(m));
let h=document.querySelector('.chart-slice:has(#chart-id-529) div:has(>.header-title)');
console.log('BANNER529',h?h.outerHTML.slice(0,1200):'none');
let s=document.querySelector('.chart-slice:has(#chart-id-529)');
console.log('SLICE529',s?s.className+' h='+s.offsetHeight:'none');
})();
