(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let md=JSON.parse(d.json_metadata||'{}');
for(let f of md.native_filter_configuration||[]){
if(f.name==='Periode')f.chartsInScope=[540,539];
if(f.name==='Flag JF')f.chartsInScope=[540,539];
}
let put=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({json_metadata:JSON.stringify(md)})});
console.log('SCOPE put',put.status);
})();
