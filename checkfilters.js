(async()=>{
for(let id of[170,173,177]){
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
let md=JSON.parse(d.json_metadata||'{}');
for(let f of(md.native_filter_configuration||[])){
console.log('FILT',id,f.name,JSON.stringify(f.targets));
}
console.log('MDKEYS',id,Object.keys(md).join(','));
}
})();
