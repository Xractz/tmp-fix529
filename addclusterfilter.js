(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let id of[170,177,179,180]){
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
let md=JSON.parse(d.json_metadata||'{}');
let nf=md.native_filter_configuration||[];
console.log('FILTERS',id,nf.map(f=>f.name).join('|'));
if(nf.some(f=>f.name==='Area Cluster')){console.log('CLUSTERFILTER exists',id);continue;}
let area=nf.find(f=>f.name==='Area');
if(!area){console.log('CLUSTERFILTER noarea',id);continue;}
let clone=JSON.parse(JSON.stringify(area));
clone.id='NATIVE_FILTER-areaClusterQC';
clone.name='Area Cluster';
let fix=o=>{
if(Array.isArray(o))o.forEach(fix);
else if(o&&typeof o==='object')for(let k in o){
if(k==='name'&&o[k]==='area')o[k]='area_cluster';
else if(k==='column'&&o[k]==='area')o[k]='area_cluster';
else fix(o[k]);
}};
fix(clone.targets);
if(clone.controlValues)clone.controlValues={};
if(clone.defaultDataMask)clone.defaultDataMask={extraFormData:{},filterState:{value:null},ownState:{}};
let idx=nf.indexOf(area);
nf.splice(idx+1,0,clone);
md.native_filter_configuration=nf;
let r=await fetch('/api/v1/dashboard/'+id,{method:'PUT',headers:H,body:JSON.stringify({json_metadata:JSON.stringify(md)})});
console.log('CLUSTERFILTER',id,r.status,JSON.stringify(clone.targets));
}
})();
