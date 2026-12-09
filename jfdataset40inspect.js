(async()=>{
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
let s=ds.sql||'';
console.log('JFDS40 len',s.length);
for(let key of['tm_kol2','tm_130','tm_tot','lm_kol2']){
let i=s.indexOf(key);
console.log('JFDS40',key,i,s.slice(Math.max(0,i-420),i+80));
}
})();
