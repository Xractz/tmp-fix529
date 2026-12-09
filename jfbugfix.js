(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let id of[539,540]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params||'{}');
p.order_by_cols=['["flag_sort",true]','["flag_jf",true]','["batch_sort",true]'];
p.order_desc=false;
p.row_limit=500;
let qc=JSON.parse(p.query_context||ch.query_context||'{}');
for(let q of qc.queries||[]){
q.orderby=[['flag_sort',true],['flag_jf',true],['batch_sort',true]];
q.row_limit=500;
}
p.query_context=JSON.stringify(qc);
let r=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p),query_context:p.query_context})});
console.log('JFBUGFIX chart',id,r.status);
}
let db=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=db.css||'';
let marker='/*JF-HOVER-FIX2*/';
let i=css.indexOf(marker);
if(i>=0)css=css.slice(0,i);
let add=marker;
add+='#chart-id-539 tbody tr:hover,#chart-id-540 tbody tr:hover{position:relative;z-index:9998;}';
add+='#chart-id-539 tbody td:hover,#chart-id-540 tbody td:hover{overflow:visible!important;position:relative!important;z-index:9999!important;}';
add+='#chart-id-539 tbody td:hover .amtv::after{content:attr(title)!important;position:absolute!important;left:50%!important;bottom:calc(100% + 4px)!important;top:auto!important;transform:translateX(-50%)!important;background:#111827!important;color:#fff!important;font-weight:700!important;font-size:12px!important;line-height:1.2!important;padding:4px 7px!important;border-radius:4px!important;box-shadow:0 2px 8px rgba(0,0,0,.35)!important;white-space:nowrap!important;z-index:10000!important;pointer-events:none!important;}';
add+='#chart-id-540 tbody td[title]:hover::before{content:attr(title) "%"!important;position:absolute!important;left:50%!important;bottom:calc(100% + 4px)!important;top:auto!important;transform:translateX(-50%)!important;background:#111827!important;color:#fff!important;font-weight:700!important;font-size:12px!important;line-height:1.2!important;padding:4px 7px!important;border-radius:4px!important;box-shadow:0 2px 8px rgba(0,0,0,.35)!important;white-space:nowrap!important;z-index:10000!important;pointer-events:none!important;}';
add+='#chart-id-539 tbody tr:first-child td:hover .amtv::after,#chart-id-540 tbody tr:first-child td[title]:hover::before{top:calc(100% + 4px)!important;bottom:auto!important;}';
let r=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({css:css+add})});
console.log('JFBUGFIX css',r.status);
})();
