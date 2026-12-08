(async()=>{
function walk(o,p,id){
if(!o||typeof o!=='object')return;
for(let k in o){
let v=o[k];
if(/dataset|datasource/i.test(k))console.log('MDDS',id,p+'.'+k,JSON.stringify(v).slice(0,200));
walk(v,p+'.'+k,id);
}
}
for(let id of[159,170,173,177]){
let r=await fetch('/api/v1/dashboard/'+id+'/datasets');console.log('DSEND',id,r.status,(await r.text()).slice(0,150));
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
walk(JSON.parse(d.json_metadata||'{}'),'md',id);
}
})();
