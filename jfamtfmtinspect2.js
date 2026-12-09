(async()=>{
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
let qc=JSON.parse(p.query_context||ch.query_context||'{}');
let cols=(qc.queries&&qc.queries[0]&&qc.queries[0].columns)||[];
console.log('JFAMTQC cols',cols.length);
for(let col of cols.slice(0,8))console.log('JFAMTQC col',typeof col,JSON.stringify(col).slice(0,160));
console.log('JFAMT paramslen',(ch.params||'').length,'changed',ch.changed_on);
})();
