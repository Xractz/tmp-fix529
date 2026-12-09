(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let map={'DIFF KOL2':'kol2','DIFF 1-30':'130','DIFF 31-60':'3160','DIFF 61-90':'6190','DIFF NPL':'npl','DIFF 91-120':'91120','DIFF 121-150':'121150','DIFF 151-180':'151180','DIFF 180 Up':'180up'};
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
let n=0;
for(let col of p.all_columns||[]){
if(col&&map[col.label]){
col.sqlExpression='tm_'+map[col.label]+'-lm_'+map[col.label];
n++;
}
}
let put=await fetch('/api/v1/chart/539',{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('AMTGRP diffrevert',put.status,'cols',n);
})();
