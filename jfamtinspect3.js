(async()=>{
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
console.log('JFAMTKEYS',Object.keys(p).slice(20).join(','));
let db=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=db.css||'';
for(let marker of['JF-HOVER-VALUE','JF-HOVER-FIRSTROW']){
let i=css.indexOf(marker);
console.log('JFAMTCSS',marker,css.slice(i,i+700));
}
})();
