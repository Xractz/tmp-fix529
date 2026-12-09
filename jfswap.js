(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let r1=await fetch('/api/v1/chart/539',{method:'PUT',headers:H,body:JSON.stringify({slice_name:'JF Summary AMT'})});
console.log('JFTITLE',r1.status,ch.slice_name);
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let pos=JSON.parse(d.position_json);
let comps=[];
let walk=o=>{
if(Array.isArray(o))o.forEach(walk);
else if(o&&typeof o==='object'){
if(o.meta&&o.meta.chartId)comps.push(o);
Object.values(o).forEach(walk);
}};
walk(pos);
console.log('JFPOS',comps.map(x=>x.meta.chartId+':'+x.meta.sliceName).join('|'));
let a=comps.find(x=>x.meta.chartId===539),b=comps.find(x=>x.meta.chartId===540);
if(a&&b){
let t=a.meta.chartId;a.meta.chartId=b.meta.chartId;b.meta.chartId=t;
let s=a.meta.sliceName;a.meta.sliceName=b.meta.sliceName;b.meta.sliceName=s;
if(a.meta.sliceName==='JF Summary AMT (juta)')a.meta.sliceName='JF Summary AMT';
if(b.meta.sliceName==='JF Summary AMT (juta)')b.meta.sliceName='JF Summary AMT';
let r2=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({position_json:JSON.stringify(pos)})});
console.log('JFSWAP',r2.status,comps.map(x=>x.meta.chartId+':'+x.meta.sliceName).join('|'));
}else console.log('JFSWAP notfound');
})();
