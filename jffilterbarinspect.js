(async()=>{
for(let id of[170,173]){
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
let m=JSON.parse(d.json_metadata||'{}');
let p=JSON.parse(d.position_json||'{}');
console.log('FILTERBAR',id,'meta_keys',Object.keys(m).join(','));
console.log('FILTERBAR',id,'orientation',m.filter_bar_orientation,'expanded',m.expanded_slices,'cross',JSON.stringify(m.cross_filter_config||{}));
console.log('FILTERBAR',id,'pos_keys',Object.keys(p).slice(0,20).join(','));
for(let k of Object.keys(p)){
let v=p[k];
if(v&&typeof v==='object'&&JSON.stringify(v).includes('FILTER'))console.log('FILTERBAR',id,k,JSON.stringify(v).slice(0,500));
}
}
})();
