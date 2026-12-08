(async()=>{
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let css=d.css||'';
css.split('}').forEach(r=>{if(r.includes('529')&&(r.includes('f2b705')||r.includes('FFB700')||r.includes('ffb700')||r.includes('gold')||r.includes('linear-gradient')||r.includes('clip-path')||r.includes('background')))console.log('CSSRULE',r+'}');});
let h=document.querySelector('.chart-slice:has(#chart-id-529) div:has(>.header-title)');
console.log('HEADER',h.getBoundingClientRect().height,getComputedStyle(h).background);
let s=document.querySelector('.chart-slice:has(#chart-id-529)');
console.log('SLICE',s.getBoundingClientRect().height,getComputedStyle(s).backgroundColor);
let b=getComputedStyle(h,'::before');
console.log('BEFORE',b.background,b.clipPath,b.width,b.height,b.top,b.left);
let a=getComputedStyle(h,'::after');
console.log('AFTER',a.content,a.left,a.top);
})();
