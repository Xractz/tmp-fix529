(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let maps={179:{527:557,528:558,529:559},180:{551:560,552:561,553:562}};
for(let id in maps){
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
let remap=s=>{for(let o in maps[id]){s=s.split('#chart-id-'+o).join('#chart-id-'+maps[id][o]);s=s.replace(new RegExp('\\b'+o+'\\b','g'),maps[id][o]);}return s;};
let r=await fetch('/api/v1/dashboard/'+id,{method:'PUT',headers:H,body:JSON.stringify({css:remap(d.css||''),position_json:remap(d.position_json||'{}'),json_metadata:remap(d.json_metadata||'{}')})});
console.log('FIXPOS',id,r.status);
}
})();
