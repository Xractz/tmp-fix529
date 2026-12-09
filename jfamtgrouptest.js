(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
function grp(x){
let s='toString(toInt64(abs('+x+')))';
return "concat(if("+x+"<0,'-',''),multiIf(length("+s+")<=3,"+s+",length("+s+")<=6,concat(substring("+s+",1,length("+s+")-3),',',substring("+s+",length("+s+")-2)),concat(substring("+s+",1,length("+s+")-6),',',substring("+s+",length("+s+")-5,3),',',substring("+s+",length("+s+")-2))))";
}
let sql='select '+grp('26719612')+' a, '+grp('-452389')+' b, '+grp('797712')+' c, '+grp('0')+' d';
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:10})});
console.log('AMTGRP status',r.status);
let j=await r.json();
console.log('AMTGRP result',JSON.stringify(j.data||j).slice(0,500));
})();
