(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let r=await fetch('/api/v1/dataset/40',{method:'PUT',headers:H,body:JSON.stringify({schema:'olap_db'})});
console.log('PUTSCHEMA40',r.status,(await r.text()).slice(0,200));
let r2=await fetch('/api/v1/dashboard/173/datasets');
console.log('DS173',r2.status,(await r2.text()).slice(0,300));
})();
