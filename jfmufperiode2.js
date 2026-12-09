(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
let s=ds.sql.split("HAVING flag_jf like 'JF_%' OR flag_jf='MUF'").join("HAVING flag_jf like 'JF_%' OR if(flag_jf='','MUF',flag_jf)='MUF'");
console.log('HAVING2',ds.sql.length,s.length);
let put=await fetch('/api/v1/dataset/40',{method:'PUT',headers:H,body:JSON.stringify({sql:s})});
console.log('HAVING2 put',put.status);
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let md=JSON.parse(d.json_metadata||'{}');
for(let f of md.native_filter_configuration||[]){
console.log('FILTER',f.name,JSON.stringify(f.controlValues),JSON.stringify(f.defaultDataMask));
if(f.name==='Periode'){
f.controlValues=Object.assign({},f.controlValues,{multiSelect:false,defaultToFirstItem:true,sortAscending:false,instantFiltering:true,creatable:true,enableEmptyFilter:false,inverseSelection:false});
f.defaultDataMask={filterState:{value:[]},extraFormData:{}};
}
}
put=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({json_metadata:JSON.stringify(md)})});
console.log('PERIODE2 put',put.status);
})();
