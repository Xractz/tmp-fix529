(async()=>{
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let md=JSON.parse(d.json_metadata);
console.log('JAMFILTER',JSON.stringify(md.native_filter_configuration[1]));
let css=d.css;let i=css.indexOf('EDM-BANNER');
console.log('CSSBANNER',css.slice(i,i+2500));
let h=document.querySelector('.chart-slice:has(#chart-id-529) div:has(>.header-title)');
console.log('HEADERHTML',h?h.outerHTML.slice(0,1500):'none');
let s=document.querySelector('.chart-slice:has(#chart-id-529)');
console.log('SLICE',s.offsetHeight,s.innerHTML.slice(0,800));
})();
