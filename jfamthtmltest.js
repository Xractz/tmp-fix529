(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
function grp(x){let s='toString(toInt64(abs('+x+')))';return "concat(if("+x+"<0,'-',''),multiIf(length("+s+")<=3,"+s+",length("+s+")<=6,concat(substring("+s+",1,length("+s+")-3),',',substring("+s+",length("+s+")-2)),concat(substring("+s+",1,length("+s+")-6),',',substring("+s+",length("+s+")-5,3),',',substring("+s+",length("+s+")-2))))"}
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
p.allow_render_html=true;
for(let col of p.all_columns||[]){
if(col&&col.label==='LM KOL2'){
let e='('+col.sqlExpression+')';
col.sqlExpression="concat('<span class=\"amtv\" data-v=\"',"+grp(e)+",'\">',"+grp(e)+",'</span>')";
}
}
let r=await fetch('/api/v1/chart/539',{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('JFAMTHTML test',r.status);
})();
