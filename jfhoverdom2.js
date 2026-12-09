(async()=>{
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=d.css||'';
console.log('HOVERDOM seg1',css.slice(24482,24850));
console.log('HOVERDOM seg2',css.slice(24850,25180));
})();
