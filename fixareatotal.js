(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ds=(await(await fetch('/api/v1/dataset/42')).json()).result;
let s=ds.sql;
let i=s.indexOf('mufnet_label');
console.log('MUFNETLABEL',i,s.slice(i-260,i+40));
let old="if(branch='',' ',if(mufnet='','Total',mufnet))mufnet_label";
let alt="if(branch='',' ',if(mufnet='','Total',mufnet)) mufnet_label";
let news=s;
if(s.includes(old))news=s.replace(old,"if(mufnet='','Total',mufnet)mufnet_label");
else if(s.includes(alt))news=s.replace(alt,"if(mufnet='','Total',mufnet) mufnet_label");
console.log('MUFNETLABEL changed',news!==s,s.length,news.length);
if(news!==s){
let put=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({sql:news})});
console.log('MUFNETLABEL put',put.status);
}
let map={177:[551,552],180:[560,561]};
for(let id of[177,180]){
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
let css=d.css||'';
let marker='/*QC-TOTAL-TEXT2*/';
let mi=css.indexOf(marker);
if(mi>=0)css=css.slice(0,mi);
let r=marker;
for(let ch of map[id]){
let at='#chart-id-'+ch+' tbody tr:has(>td:nth-child(2).superset-uqlbpa)>';
r+=at+'td:nth-child(2){color:transparent!important;padding-left:0!important;}';
r+=at+'td:nth-child(3){color:#000!important;font-weight:700!important;text-indent:-110px!important;overflow:visible!important;}';
}
let put=await fetch('/api/v1/dashboard/'+id,{method:'PUT',headers:H,body:JSON.stringify({css:css+r})});
console.log('TOTALTEXT2',id,put.status);
}
})();
