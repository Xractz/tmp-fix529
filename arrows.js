(async()=>{
let m=new Map();
document.querySelectorAll('#chart-id-527 tbody tr,#chart-id-528 tbody tr').forEach(tr=>{
[...tr.children].slice(17).forEach(td=>{
let bg=getComputedStyle(td).backgroundColor;
td.className.split(' ').forEach(cl=>{
if(cl.startsWith('superset-'))m.set(cl,bg);});});});
let css='';
m.forEach((bg,cl)=>{
if(bg.startsWith('rgba(217'))css+='#chart-id-527 td.'+cl+'::before,#chart-id-528 td.'+cl+'::before{content:"\\2193 ";color:#1b5e20;font-weight:700}';
if(bg.startsWith('rgba(244'))css+='#chart-id-527 td.'+cl+'::before,#chart-id-528 td.'+cl+'::before{content:"\\2191 ";color:#b71c1c;font-weight:700}';});
console.log('ARROWCLASSES',m.size,css.length);
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let d=(await(await fetch('/api/v1/dashboard/170')).json()).result;
let full=(d.css||'').split('/*DIFF-ARROWS-ALL*/')[0]+'\n/*DIFF-ARROWS-ALL*/'+css;
let r=await fetch('/api/v1/dashboard/170',{method:'PUT',headers:H,body:JSON.stringify({css:full})});
console.log('ARROWSCSS',r.status,full.length);
})();
