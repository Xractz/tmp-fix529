(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
function grp(x){let s='toString(toInt64(abs('+x+')))';return "concat(if("+x+"<0,'-',''),multiIf(length("+s+")<=3,"+s+",length("+s+")<=6,concat(substring("+s+",1,length("+s+")-3),',',substring("+s+",length("+s+")-2)),concat(substring("+s+",1,length("+s+")-6),',',substring("+s+",length("+s+")-5,3),',',substring("+s+",length("+s+")-2))))"}
let ds=(await(await fetch('/api/v1/dataset/39')).json()).result;
let metrics=ds.metrics||[];
let m=metrics.find(x=>x.metric_name==='tm_a0_rp');
console.log('QCPROBE orig',m.expression);
if(!m.expression.includes('amtv')){
let inner=m.expression;
m.expression="arrayMap(v->concat('<span class=\"amtv\" title=\"',"+grp('v')+",'\">',"+grp('v')+",'</span>'),["+inner+"])[1]";
}
let fields=['id','metric_name','verbose_name','metric_type','expression','description','d3format','warning_text','extra'];
let payload=metrics.map(x=>{let o={};for(let f of fields)o[f]=x[f];return o});
let r=await fetch('/api/v1/dataset/39',{method:'PUT',headers:H,body:JSON.stringify({metrics:payload})});
console.log('QCPROBE put',r.status,'exprlen',m.expression.length);
})();
