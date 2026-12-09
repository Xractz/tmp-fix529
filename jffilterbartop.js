(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d170=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let css170=d170.css||'';
let hits=[];
for(let part of css170.split('}')){
if(part.toLowerCase().includes('filter'))hits.push(part.slice(-260)+'}');
}
console.log('FILTERTOP css170',hits.slice(0,8).join(' || '));
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let m=JSON.parse(d.json_metadata||'{}');
m.filter_bar_orientation='HORIZONTAL';
let put=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({json_metadata:JSON.stringify(m)})});
console.log('FILTERTOP put173',put.status);
})();
