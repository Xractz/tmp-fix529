(async()=>{
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
console.log('JFSQLTAIL',ds.sql.slice(1500));
console.log('JFSQLMID',ds.sql.slice(700,1500));
})();
