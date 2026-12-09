(async()=>{
for(let id of[177,180]){
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
let css=d.css||'';
let rules=css.split('}').filter(r=>r.includes('tr:has'));
console.log('TOTALCSS',id,rules.length);
for(let r of rules.slice(0,12))console.log('RULE',r.slice(0,260));
}
})();
