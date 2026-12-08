(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let db=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let md=JSON.parse(db.json_metadata);let css=db.css||'';
md.native_filter_configuration.slice(0,2).forEach(f=>f.chartsInScope=[529,528,527]);
let lb=await(await fetch('https://www.gmlperformance.com/images/services/purpose-driven-strategy/muf.png')).blob();
let bmp=await createImageBitmap(lb);
let cv=document.createElement('canvas');cv.width=400;cv.height=163;
let cx=cv.getContext('2d');cx.drawImage(bmp,0,0,400,163);
cx.globalCompositeOperation='source-in';cx.fillStyle='#fff';cx.fillRect(0,0,400,163);
let logo=cv.toDataURL('image/png');
let B='.chart-slice:has(#chart-id-529) div:has(>.header-title)';
let add='/*EDM-BANNER*/'
+B+'{position:relative!important;background:linear-gradient(112deg,#f5b731 0 290px,#003d79 291px)!important;padding-left:470px!important;min-height:86px!important;}'
+B+'::before{content:"";position:absolute;left:18px;top:50%;width:190px;height:77px;transform:translateY(-50%);background:url('+logo+') center/contain no-repeat;}'
+B+'::after{content:"EDM"!important;position:absolute;left:322px;top:50%;transform:translateY(-50%);color:#fff!important;font-size:36px!important;font-weight:800!important;border-left:2px solid #fff;padding-left:18px;}'
+B+' .header-title a{color:#fff!important;font-size:24px!important;font-weight:800!important;}'
+'#chart-id-529 td{height:97px!important;vertical-align:middle!important;}'
+'#chart-id-529 th svg{display:none!important;}'
+'.chart-slice:has(#chart-id-529){overflow:hidden!important;}';
if(!css.includes('EDM-BANNER'))css+=add;
let r=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({json_metadata:JSON.stringify(md),css:css})});
console.log('FIX529',r.status,css.length);
let ds=(await(await fetch('/api/v1/dataset/39')).json()).result;
let mets=ds.metrics.map(m=>{let e=m.expression||'';
if(m.metric_name.endsWith('_rp')&&!e.includes('1000000000'))e='('+e+')/1000000000';
return {id:m.id,metric_name:m.metric_name,verbose_name:m.verbose_name,expression:e,description:m.description,d3format:m.d3format,extra:m.extra}});
let rd=await fetch('/api/v1/dataset/39',{method:'PUT',headers:H,body:JSON.stringify({metrics:mets})});
console.log('AMOUNTMILIAR',rd.status);
for(let [id,name] of [[527,'AREA CLUSTER - PERCENTAGE'],[528,'AREA CLUSTER - AMOUNT']]){
let rr=await fetch('/api/v1/chart/'+id,{method:'PUT',headers:H,body:JSON.stringify({slice_name:name})});
console.log('TITLE',id,rr.status);}
let ch=(await(await fetch('/api/v1/chart/529')).json()).result;
let pr=ch.params.split('any(periode)').join('max(periode)').split('min(periode)').join('max(periode)');
let rc=await fetch('/api/v1/chart/529',{method:'PUT',headers:H,body:JSON.stringify({params:pr})});
console.log('CH529MAX',rc.status,pr!==ch.params);

})();
