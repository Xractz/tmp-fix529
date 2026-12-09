(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let id of[539,540]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params);
p.order_by_cols=['["flag_sort",true]','["flag_jf",true]','["batch_sort",true]'];
let put=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('ORDER',id,put.status);
}
let d=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let md=JSON.parse(d.json_metadata||'{}');
console.log('FILTERS',JSON.stringify(md.native_filter_configuration));
for(let f of md.native_filter_configuration||[]){
if(f.name==='Periode'){
f.defaultDataMask={filterState:{value:null},extraFormData:{}};
f.controlValues={multiSelect:false,defaultToFirstItem:true,sortAscending:false,instantFiltering:true};
}
}
let put=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({json_metadata:JSON.stringify(md)})});
console.log('PERIODE default put',put.status);
})();
