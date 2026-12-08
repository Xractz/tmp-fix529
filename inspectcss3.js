(async()=>{
let dash=(await(await fetch('/api/v1/dashboard/177')).json()).result;
let css=dash.css;
let parts=css.split('}');
for(let p of parts){if(p.includes('#chart-id-551')&&(p.includes('nth-child(3)')||p.includes('ffc000')||p.includes('MUFNET3')))console.log('RULE',p.slice(-260)+'}');}
let th=document.querySelector('#chart-id-551 thead tr').children[2];
console.log('TH3',th.tagName,th.textContent,getComputedStyle(th).backgroundColor,th.className);
let tbl=document.querySelector('#chart-id-551 table');
console.log('TBLW',tbl.getBoundingClientRect().width,tbl.parentElement.getBoundingClientRect().width);
})();
