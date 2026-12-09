(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
function grpInt(x){let s='toString(toInt64(abs('+x+')))';return "concat(if("+x+"<0,'-',''),multiIf(length("+s+")<=3,"+s+",length("+s+")<=6,concat(substring("+s+",1,length("+s+")-3),',',substring("+s+",length("+s+")-2)),concat(substring("+s+",1,length("+s+")-6),',',substring("+s+",length("+s+")-5,3),',',substring("+s+",length("+s+")-2))))"}
function grp3(v){let ip='floor(abs('+v+'))';let fr='toInt64(round((abs('+v+')-floor(abs('+v+')))*1000,0))';let frs="multiIf("+fr+"<10,concat('00',toString("+fr+")),"+fr+"<100,concat('0',toString("+fr+")),toString("+fr+"))";return "concat(if("+v+"<0,'-',''),"+grpInt(ip).replace("if("+ip+"<0,'-',''),","")+",'.',"+frs+")"}
let sql='select '+grp3('8904.123')+' a,'+grp3('-21.005')+' b,'+grp3('0.5')+' c,'+grp3('-0.001')+' d';
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:10})});
let j=await r.json().catch(()=>({}));
console.log('QCDECTEST',r.status,JSON.stringify(j.data||j.error||j).slice(0,300));
})();
