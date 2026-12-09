(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let map={170:[527,528],179:[557,558],177:[551,552],180:[560,561]};
for(let id of[170,177,179,180]){
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
let css=d.css||'';
let marker='/*QC-ALIGN-CENTER*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let rules=marker;
let dims=(id===177||id===180)?3:1;
for(let ch of map[id]){
rules+='#chart-id-'+ch+' table{table-layout:fixed!important;width:100%!important;}';
rules+='#chart-id-'+ch+' div{scrollbar-width:none!important;}';
rules+='#chart-id-'+ch+' div::-webkit-scrollbar{width:0!important;height:0!important;display:none!important;}';
for(let i=1;i<=dims;i++)rules+='#chart-id-'+ch+' td:nth-child('+i+') {text-align:center!important;vertical-align:middle!important;}';
}
let r=await fetch('/api/v1/dashboard/'+id,{method:'PUT',headers:H,body:JSON.stringify({css:css+rules})});
let md=JSON.parse(d.json_metadata||'{}');
let per=(md.native_filter_configuration||[]).find(f=>f.name==='Periode');
let before=JSON.stringify(per.targets);
per.targets=[{datasetId:41,column:{name:'periode'}}];
let r2=await fetch('/api/v1/dashboard/'+id,{method:'PUT',headers:H,body:JSON.stringify({json_metadata:JSON.stringify(md)})});
console.log('QCSAME',id,r.status,r2.status,before);
}
})();
