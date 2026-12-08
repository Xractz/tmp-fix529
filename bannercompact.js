(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let css=(d.css||'').split('/*BANNER-COMPACT*/')[0]+'\n/*BANNER-COMPACT*/#chart-id-529{margin-top:-58px!important}';
let pos=JSON.parse(d.position_json);
let walk=o=>{if(!o||typeof o!=='object')return;if(o.meta&&o.meta.chartId===529)o.meta.height=19;Object.values(o).forEach(walk);};
walk(pos);
let r=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({css:css,position_json:JSON.stringify(pos)})});
console.log('BANNERCOMPACT',r.status);
})();
