(async()=>{
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
let s=ds.sql||'';
console.log('JFDS40 seg0',s.slice(0,900));
console.log('JFDS40 seg1',s.slice(900,1800));
console.log('JFDS40 seg2',s.slice(1800,2700));
console.log('JFDS40 tail',s.slice(-1200));
})();
