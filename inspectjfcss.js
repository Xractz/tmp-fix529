(async()=>{
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
console.log('JFCSS len',d.css.length);
console.log('JFCSS',d.css.slice(0,1200));
})();
