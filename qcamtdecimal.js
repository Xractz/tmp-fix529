(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
function grpInt(x){let s='toString(toInt64(abs('+x+')))';return "concat(if("+x+"<0,'-',''),multiIf(length("+s+")<=3,"+s+",length("+s+")<=6,concat(substring("+s+",1,length("+s+")-3),',',substring("+s+",length("+s+")-2)),concat(substring("+s+",1,length("+s+")-6),',',substring("+s+",length("+s+")-5,3),',',substring("+s+",length("+s+")-2))))"}
function grp3(v){
let ip='floor(abs('+v+'))';
let fr='toInt64(round((abs('+v+')-floor(abs('+v+')))*1000,0))';
let frs="multiIf("+fr+"<10,concat('00',toString("+fr+")),"+fr+"<100,concat('0',toString("+fr+")),toString("+fr+"))";
return "concat(if("+v+"<0,'-',''),"+grpInt(ip).replace("if("+ip+"<0,'-',''),","")+",'.',"+frs+")";
}
let fields=['id','metric_name','verbose_name','metric_type','expression','description','d3format','warning_text','extra'];
for(let dsid of[39,42]){
let ds=(await(await fetch('/api/v1/dataset/'+dsid)).json()).result;
let metrics=ds.metrics||[];
let n=0;
for(let m of metrics){
let mm=m.metric_name.match(/^(tm|lm|diff)_(a0|a30|a60|a90|a120|a150|a180|akol2)_rp$/);
if(!mm)continue;
if(!m.expression.includes('/1000000000')){console.log('QCDEC skip',dsid,m.metric_name);continue}
let k=mm[2];
let inner=mm[1]==='diff'?'round((sum(tm_'+k+')-sum(lm_'+k+'))/1000000000,3)':'round(sum('+mm[1]+'_'+k+')/1000000000,3)';
let cls=mm[1]==='diff'?"concat('amtv ',if(v<0,'dn',if(v>0,'dp','dz')))":"'amtv'";
m.expression="arrayMap(v->concat('<span class=\"',"+cls+",'\" title=\"',"+grp3('v')+",'\">',"+grp3('v')+",'</span>'),["+inner+"])[1]";
n++;
}
let payload=metrics.map(x=>{let o={};for(let f of fields)o[f]=x[f];return o});
let r=await fetch('/api/v1/dataset/'+dsid,{method:'PUT',headers:H,body:JSON.stringify({metrics:payload})});
console.log('QCDEC dataset',dsid,r.status,'transformed',n);
}
})();
