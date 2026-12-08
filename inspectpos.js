(()=>{let s=document.querySelector('.chart-slice:has(#chart-id-529)').getBoundingClientRect();
let t=document.querySelector('.chart-slice:has(#chart-id-529) .header-title').getBoundingClientRect();
let c=document.querySelector('#chart-id-529').getBoundingClientRect();
console.log('POS slice',s.top,s.height,'title',t.top-s.top,t.height,'chart',c.top-s.top,c.height);})();
