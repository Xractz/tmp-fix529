(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
function grp(x){let s='toString(toInt64(abs('+x+')))';return "concat(if("+x+"<0,'-',''),multiIf(length("+s+")<=3,"+s+",length("+s+")<=6,concat(substring("+s+",1,length("+s+")-3),',',substring("+s+",length("+s+")-2)),concat(substring("+s+",1,length("+s+")-6),',',substring("+s+",length("+s+")-5,3),',',substring("+s+",length("+s+")-2))))"}
let fields=['id','metric_name','verbose_name','metric_type','expression','description','d3format','warning_text','extra'];
for(let dsid of[39,42]){
let ds=(await(await fetch('/api/v1/dataset/'+dsid)).json()).result;
let metrics=ds.metrics||[];
let n=0;
for(let m of metrics){
if(!m.metric_name.endsWith('_rp'))continue;
if(m.expression.includes('amtv'))continue;
let inner=m.expression;
let cls=m.metric_name.startsWith('diff_')?"concat('amtv ',if(v<0,'dn',if(v>0,'dp','dz')))":"'amtv'";
m.expression="arrayMap(v->concat('<span class=\"',"+cls+",'\" title=\"',"+grp('v')+",'\">',"+grp('v')+",'</span>'),["+inner+"])[1]";
n++;
}
let payload=metrics.map(x=>{let o={};for(let f of fields)o[f]=x[f];return o});
let r=await fetch('/api/v1/dataset/'+dsid,{method:'PUT',headers:H,body:JSON.stringify({metrics:payload})});
console.log('QCALL dataset',dsid,r.status,'transformed',n,'totalmetrics',metrics.length);
}
let dashCharts={170:[527,528],177:[551,552],179:[557,558],180:[560,561]};
for(let dash of[170,177,179,180]){
let db=(await(await fetch('/api/v1/dashboard/'+dash)).json()).result;
let css=db.css||'';
let marker='/*QC-AMT-FMT*/';
let i=css.indexOf(marker);
if(i>=0)css=css.slice(0,i);
let add=marker;
for(let id of dashCharts[dash]){
let at='#chart-id-'+id+' ';
add+=at+'tbody tr:hover{position:relative;z-index:9998;}';
add+=at+'tbody td:hover,'+at+'tfoot td:hover{overflow:visible!important;position:relative!important;z-index:9999!important;}';
add+=at+'tbody td .amtv,'+at+'tfoot td .amtv{display:block;}';
add+=at+'tbody td:hover .amtv::after,'+at+'tfoot td:hover .amtv::after{content:attr(title)!important;position:absolute!important;left:50%!important;bottom:calc(100% + 4px)!important;top:auto!important;transform:translateX(-50%)!important;background:#111827!important;color:#fff!important;font-weight:700!important;font-size:12px!important;line-height:1.2!important;padding:4px 7px!important;border-radius:4px!important;box-shadow:0 2px 8px rgba(0,0,0,.35)!important;white-space:nowrap!important;z-index:10000!important;pointer-events:none!important;}';
add+=at+'tbody tr:first-child td:hover .amtv::after{top:calc(100% + 4px)!important;bottom:auto!important;}';
add+=at+'tbody td:has(>span.dn),'+at+'tfoot td:has(>span.dn){background:#d9ead3!important;}';
add+=at+'tbody td:has(>span.dp),'+at+'tfoot td:has(>span.dp){background:#f4cccc!important;}';
add+=at+'tbody td:has(>span.dn)::before,'+at+'tfoot td:has(>span.dn)::before{content:"\\25BC ";color:#1b5e20;font-size:.8em;}';
add+=at+'tbody td:has(>span.dp)::before,'+at+'tfoot td:has(>span.dp)::before{content:"\\25B2 ";color:#7f1d1d;font-size:.8em;}';
}
let r=await fetch('/api/v1/dashboard/'+dash,{method:'PUT',headers:H,body:JSON.stringify({css:css+add})});
console.log('QCALL dash',dash,r.status,'cssadd',add.length);
}
})();
