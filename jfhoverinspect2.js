(async()=>{
let ch=(await(await fetch('/api/v1/chart/540')).json()).result;
let p=JSON.parse(ch.params||'{}');
console.log('HOVER2 cols',JSON.stringify(p.all_columns).slice(0,1200));
console.log('HOVER2 config',JSON.stringify(p.column_config).slice(0,1200));
let ch2=(await(await fetch('/api/v1/chart/539')).json()).result;
let p2=JSON.parse(ch2.params||'{}');
console.log('HOVER2 amtconfig',JSON.stringify(p2.column_config).slice(0,800));
})();
