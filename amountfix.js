(async()=>{
let base=new Set();
document.querySelectorAll('#chart-id-527 tbody tr,#chart-id-528 tbody tr').forEach(tr=>{
[...tr.children].slice(0,17).forEach(td=>td.className.split(' ').forEach(cl=>base.add(cl)));});
let m=new Map();
document.querySelectorAll('#chart-id-527 tbody tr,#chart-id-528 tbody tr').forEach(tr=>{
[...tr.children].slice(17).forEach(td=>{
let bg=getComputedStyle(td).backgroundColor;
td.className.split(' ').forEach(cl=>{
if(cl.startsWith('superset-')&&!base.has(cl))m.set(cl,bg);});});});
let css='';
m.forEach((bg,cl)=>{
if(bg.startsWith('rgba(217'))css+='#chart-id-527 td.'+cl+'::before,#chart-id-528 td.'+cl+'::before{content:"\\2193 ";color:#1b5e20;font-weight:700}';
if(bg.startsWith('rgba(244'))css+='#chart-id-527 td.'+cl+'::before,#chart-id-528 td.'+cl+'::before{content:"\\2191 ";color:#b71c1c;font-weight:700}';});
console.log('ARROWCLASSES2',m.size,css.length);
let width='/*AMOUNT-WIDTH*/#chart-id-528 table{width:100%!important;table-layout:fixed!important}#chart-id-528 table:has(tbody td){width:calc(100% + 8px)!important}#chart-id-528 th:first-child,#chart-id-528 td:first-child{width:9%!important}#chart-id-528 th:not(:first-child),#chart-id-528 td:not(:first-child){width:3.791%!important}#chart-id-528 th,#chart-id-528 td{font-size:10px!important;padding-left:1px!important;padding-right:1px!important;letter-spacing:-.3px}';
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let full=(d.css||'').split('/*DIFF-ARROWS-ALL*/')[0].split('/*AMOUNT-WIDTH*/')[0]+'\n/*DIFF-ARROWS-ALL*/'+css+'\n'+width;
let r=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({css:full})});
console.log('AMOUNTFIX',r.status,full.length);
})();
