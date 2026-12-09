(async()=>{
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
let s=ds.sql;
let parts=s.split('{% else %}');
console.log('JFPARTS',parts.length,parts.map(x=>x.length).join(','));
console.log('JFELSE',parts[1]);
console.log('JFMAIN1',parts[0].slice(0,900));
console.log('JFMAIN2',parts[0].slice(900,1800));
})();
