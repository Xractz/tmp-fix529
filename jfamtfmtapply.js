(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
function grp(x){let s='toString(toInt64(abs('+x+')))';return "concat(if("+x+"<0,'-',''),multiIf(length("+s+")<=3,"+s+",length("+s+")<=6,concat(substring("+s+",1,length("+s+")-3),',',substring("+s+",length("+s+")-2)),concat(substring("+s+",1,length("+s+")-6),',',substring("+s+",length("+s+")-5,3),',',substring("+s+",length("+s+")-2))))"}
let keys={'KOL2':'kol2','1-30':'130','31-60':'3160','61-90':'6190','NPL':'npl','91-120':'91120','121-150':'121150','151-180':'151180','180 Up':'180up'};
let scales={'KOL2':[100000,28000000],'1-30':[100000,26000000],'31-60':[50000,1300000],'61-90':[15000,350000],'NPL':[45000,760000],'91-120':[35000,190000],'121-150':[1000,125000],'151-180':[1000,132000],'180 Up':[66000,309000]};
let ch=(await(await fetch('/api/v1/chart/539')).json()).result;
let p=JSON.parse(ch.params||'{}');
p.allow_render_html=true;
let n=0;
for(let col of p.all_columns||[]){
if(!col||col.expressionType!=='SQL')continue;
let m=col.label.match(/^(TM|LM|DIFF) (.+)$/);
if(!m||!keys[m[2]])continue;
let k=keys[m[2]];
let e=m[1]==='TM'?'(tm_'+k+')':m[1]==='LM'?'(lm_'+k+')':'(tm_'+k+'-lm_'+k+')';
if(m[1]==='DIFF'){
let sc=scales[m[2]];
let lim='if('+e+'<0,'+sc[1]+','+sc[0]+')';
let bucket="multiIf(abs("+e+")>="+lim+",'10',abs("+e+")>="+lim+"*0.7,'9',abs("+e+")>="+lim+"*0.5,'8',abs("+e+")>="+lim+"*0.35,'7',abs("+e+")>="+lim+"*0.2,'6',abs("+e+")>="+lim+"*0.1,'5',abs("+e+")>="+lim+"*0.05,'4',abs("+e+")>="+lim+"*0.02,'3',abs("+e+")>="+lim+"*0.005,'2',"+e+"!=0,'1','0')";
col.sqlExpression="concat('<span class=\"amtv ',if("+e+"<0,'dn',if("+e+">0,'dp','dz')),"+bucket+",'\" title=\"',"+grp(e)+",'\">',"+grp(e)+",'</span>')";
}else{
col.sqlExpression="concat('<span class=\"amtv\" title=\"',"+grp(e)+",'\">',"+grp(e)+",'</span>')";
}
n++;
}
let r=await fetch('/api/v1/chart/539',{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('JFAMTFMT chart',r.status,'cols',n);
let db=(await(await fetch('/api/v1/dashboard/173')).json()).result;
let css=db.css||'';
if(!css.includes('JF-AMT-FMT')){
let add='/*JF-AMT-FMT*/#chart-id-539 tbody td{position:relative;}#chart-id-539 tbody td .amtv{display:block;}#chart-id-539 tbody td:hover .amtv::after{content:attr(title);position:absolute;left:50%;bottom:calc(100% + 4px);transform:translateX(-50%);background:#111827;color:#fff;font-weight:700;font-size:12px;line-height:1.2;padding:4px 7px;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.35);white-space:nowrap;z-index:1000;pointer-events:none;}#chart-id-539 tbody tr:first-child td:hover .amtv::after{top:calc(100% + 4px);bottom:auto;}';
for(let i=1;i<=10;i++){
let a=(0.04+i*0.09).toFixed(2);
add+='#chart-id-539 tbody td:has(.dn'+i+'){background:rgba(27,94,32,'+a+')!important;}#chart-id-539 tbody td:has(.dp'+i+'){background:rgba(183,28,28,'+a+')!important;}';
}
let r2=await fetch('/api/v1/dashboard/173',{method:'PUT',headers:H,body:JSON.stringify({css:css+add})});
console.log('JFAMTFMT css',r2.status,'add',add.length);
}else console.log('JFAMTFMT css exists');
})();
