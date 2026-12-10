(async()=>{let c=await(await fetch('/api/v1/security/csrf_token/')).json();let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let pair of[[177,[551,552]],[180,[560,561]]]){let db=(await(await fetch('/api/v1/dashboard/'+pair[0])).json()).result;let css=db.css||'';let marker='/*QC-AREA-TABLE*/';let rule=marker;for(let id of pair[1])rule+='#chart-id-'+id+' table{width:100%!important;max-width:100%!important;table-layout:fixed!important}';
let i=css.indexOf(marker);if(i>=0){let j=css.indexOf('/*',i+marker.length);css=css.slice(0,i)+rule+(j>=0?css.slice(j):'')}else css=css+rule;
let rd=await fetch('/api/v1/dashboard/'+pair[0],{method:'PUT',headers:H,body:JSON.stringify({css:css})});console.log('QCAREATABLE',pair[0],rd.status)}})()
