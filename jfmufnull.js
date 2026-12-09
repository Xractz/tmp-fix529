(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
let s=ds.sql;
s=s.split("if(flag_jf='','MUF',flag_jf) flag_jf").join("if(ifNull(flag_jf,'')='','MUF',flag_jf) flag_jf");
s=s.split("if(flag_jf='',0,1) flag_sort").join("if(ifNull(flag_jf,'')='',0,1) flag_sort");
s=s.split("if(flag_jf='','MUF',flag_jf)='MUF'").join("if(ifNull(flag_jf,'')='','MUF',flag_jf)='MUF'");
console.log('NULLFIX',ds.sql.length,s.length);
let put=await fetch('/api/v1/dataset/40',{method:'PUT',headers:H,body:JSON.stringify({sql:s})});
console.log('NULLFIX put',put.status);
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let md=JSON.parse(d.json_metadata||'{}');
for(let f of md.native_filter_configuration||[])console.log('FILT',f.name,'targets',JSON.stringify(f.targets),'scope',JSON.stringify(f.chartsInScope),'ctrl',JSON.stringify(f.controlValues),'mask',JSON.stringify(f.defaultDataMask),'cascade',JSON.stringify(f.cascadeParentIds));
})();
