(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let map={'KOL2':'kol2','1-30':'130','31-60':'3160','61-90':'6190','NPL':'npl','91-120':'91120','121-150':'121150','151-180':'151180','180 Up':'180up'};
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
let n=0;
for(let col of p.all_columns||[]){
if(col&&col.label){
let m=col.label.match(/^(TM|LM) (.+)$/);
if(m&&map[m[2]]){
col.sqlExpression=m[1].toLowerCase()+'_'+map[m[2]];
n++;
}
}
}
let put=await fetch('/api/v1/chart/539',{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('AMTGRP revert',put.status,'cols',n);
})();
