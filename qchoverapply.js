(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let dsid of[39,42]){
let d=(await(await fetch('/api/v1/dataset/'+dsid)).json()).result;
let changed=0;
let metrics=d.metrics.map(m=>{
let e=m.expression||'';
let f=m.d3format;
if(/_pct$/.test(m.metric_name)){
if(!e.includes('*100')){e='round(('+e+')*100,2)';changed++}
f='.2f';
}
return{id:m.id,metric_name:m.metric_name,verbose_name:m.verbose_name,metric_type:m.metric_type,expression:e,description:m.description,d3format:f,warning_text:m.warning_text,extra:m.extra};
});
let r=await fetch('/api/v1/dataset/'+dsid,{method:'PUT',headers:H,body:JSON.stringify({metrics:metrics})});
console.log('QCHOVER dataset',dsid,r.status,'changed',changed);
}
for(let id of[527,551,557,560]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p=JSON.parse(ch.params||'{}');
let changed=0;
for(let k of Object.keys(p.column_config||{})){
if(p.column_config[k].d3NumberFormat==='.2%'){p.column_config[k].d3NumberFormat='.2f';changed++}
}
let r=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(p)})});
console.log('QCHOVER chart',id,r.status,'changed',changed);
}
let maps={170:[527,528,2,25],177:[551,552,4,27],179:[557,558,2,25],180:[560,561,4,27]};
for(let id of Object.keys(maps)){
let db=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
let css=db.css||'';
if(css.includes('/*QC-HOVER-VALUE*/')){console.log('QCHOVER dash',id,'exists');continue}
let m=maps[id],pct=m[0],amt=m[1],a=m[2],b=m[3];
let sel=(chart,extra)=>'#chart-id-'+chart+' tbody td[title]:nth-child(n+'+a+'):nth-child(-n+'+b+')'+extra;
let tip='position:absolute;left:50%;bottom:calc(100% + 4px);transform:translateX(-50%);background:#111827;color:#fff;padding:4px 8px;border-radius:6px;font-size:12px;font-weight:700;line-height:1.2;white-space:nowrap;z-index:1000!important;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.25)';
let add='\n/*QC-HOVER-VALUE*/'
+sel(pct,'')+','+sel(amt,'')+'{position:relative}'
+sel(pct,':hover')+','+sel(amt,':hover')+'{overflow:visible!important;z-index:999!important}'
+sel(pct,'::after')+'{content:"%"}'
+sel(pct,':hover::before')+'{content:attr(title) "%";'+tip+'}'
+sel(amt,':hover::after')+'{content:attr(title);'+tip+'}'
+'#chart-id-'+pct+' tbody tr:first-child td[title]:nth-child(n+'+a+'):nth-child(-n+'+b+'):hover::before{top:calc(100% + 4px);bottom:auto}'
+'#chart-id-'+amt+' tbody tr:first-child td[title]:nth-child(n+'+a+'):nth-child(-n+'+b+'):hover::after{top:calc(100% + 4px);bottom:auto}'
+'#chart-id-'+pct+' tfoot td:nth-child(n+'+a+'):nth-child(-n+'+b+')::after{content:"%"}';
let r=await fetch('/api/v1/dashboard/'+id,{method:'PUT',headers:H,body:JSON.stringify({css:css+add})});
console.log('QCHOVER dash',id,r.status,'cssadd',add.length);
}
})();
