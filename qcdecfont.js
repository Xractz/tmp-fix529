(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let pair of[[170,528],[177,552]]){
let db=(await(await fetch('/api/v1/dashboard/'+pair[0])).json()).result;
let css=db.css||'';
let marker='/*QC-AMT-DECIMAL*/';
let rule=marker+'#chart-id-'+pair[1]+' td{font-size:7px!important;letter-spacing:-.2px!important;padding-left:1px!important;padding-right:1px!important}';
let i=css.indexOf(marker);
if(i>=0){let j=css.indexOf('/*',i+marker.length);css=css.slice(0,i)+rule+(j>=0?css.slice(j):'')}else css=css+rule;
let r=await fetch('/api/v1/dashboard/'+pair[0],{method:'PUT',headers:H,body:JSON.stringify({css:css})});
console.log('QCDECFONT',pair[0],pair[1],r.status);
}
})();
