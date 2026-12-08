(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let b=(await(await fetch('/api/v1/chart/528')).json()).result;
let pb=JSON.parse(b.params);pb.color_pn=true;
let r=await fetch('/api/v1/chart/528',{method:'PUT',headers:H,body:JSON.stringify({params:JSON.stringify(pb)})});
console.log('COLORPN528',r.status);
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let css=d.css||'';
let add='\n/*BANNER-INTEGRATED*/'
+'.chart-slice:has(#chart-id-529){position:relative!important}'
+'.chart-slice:has(#chart-id-529) div:has(>.header-title){height:104px!important;min-height:104px!important}'
+'.chart-slice:has(#chart-id-529) div:has(>.header-title)::after{content:none!important}'
+'#chart-id-529{position:absolute!important;top:60px;left:432px;right:24px;height:34px!important;overflow:visible!important;background:transparent!important}'
+'#chart-id-529 thead{display:none!important}'
+'#chart-id-529 table{background:transparent!important}'
+'#chart-id-529 tbody tr{display:flex!important;gap:44px;background:transparent!important}'
+'#chart-id-529 tbody td{background:transparent!important;border:none!important;color:#fff!important;font-size:13px!important;font-weight:400!important;text-align:left!important;height:auto!important;padding:0!important;white-space:normal!important;width:auto!important}'
+'#chart-id-529 tbody td::first-line{font-size:13px!important;font-weight:400!important;color:#fff!important}'
+'#chart-id-529 tbody td:nth-child(1)::before{content:"TM: ";font-weight:700}'
+'#chart-id-529 tbody td:nth-child(2)::before{content:"LM: ";font-weight:700}'
+'#chart-id-529 tbody td:nth-child(3){display:none!important}'
+'#chart-id-528 tfoot td:nth-child(n+18){background:#d9ead3!important}'
+'#chart-id-528 tfoot td:nth-child(n+18)::before{content:"\\2193 ";color:#1b5e20;font-weight:700}';
if(!css.includes('BANNER-INTEGRATED'))css+=add;
let pos=JSON.parse(d.position_json);
let walk=o=>{if(!o||typeof o!=='object')return;
if(o.meta&&o.meta.chartId===529){o.meta.height=18;console.log('POS529',JSON.stringify(o.meta));}
Object.values(o).forEach(walk);};
walk(pos);
let rd=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({css:css,position_json:JSON.stringify(pos)})});
console.log('BANNER2',rd.status,css.length);
})();
