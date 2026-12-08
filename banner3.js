(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql=await(await fetch('https://cdn.jsdelivr.net/gh/Xractz/tmp-fix529@b85a5cbf362cda0b6eb058bf300884ceaa132939/dataset39-v15.sql')).text();
let ds=(await(await fetch('/api/v1/dataset/39')).json()).result;
console.log('SQLLEN',sql.length,'OLD',ds.sql.length);
if(sql.length!==6184||ds.sql.length!==6086){console.log('GUARDSTOP');return;}
let r=await fetch('/api/v1/dataset/39',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});
console.log('DATASET15B',r.status);
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let css=d.css||'';
let B='.chart-slice:has(#chart-id-529) div:has(>.header-title)';
let add='\n/*BANNER-INTEGRATED2*/'
+B+'::after{content:"EDM"!important;position:absolute;left:322px;top:38px;transform:none;color:#fff!important;font-size:36px!important;font-weight:800!important;border-left:2px solid #fff;padding-left:18px}'
+'.chart-slice:has(#chart-id-529) .header-title::after{content:none!important}'
+'#chart-id-529{position:relative!important;top:auto;left:auto;right:auto;margin:-42px 24px 0 432px;height:34px!important;overflow:visible!important;background:transparent!important;z-index:3}'
+'#chart-id-529 tbody td{color:#fff!important}'
+'.chart-slice:has(#chart-id-529){overflow:visible!important}';
if(!css.includes('BANNER-INTEGRATED2'))css+=add;
let rd=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('BANNER3',rd.status,css.length);
})();
