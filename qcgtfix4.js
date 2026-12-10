(async()=>{let c=await(await fetch('/api/v1/security/csrf_token/')).json();let H={'Content-Type':'application/json','X-CSRFToken':c.result};
for(let pair of[[567,170,528],[568,179,558]]){let db=(await(await fetch('/api/v1/dashboard/'+pair[1])).json()).result;let pos=JSON.parse(db.position_json);for(let k in pos){let v=pos[k];if(v&&v.type==='CHART'&&v.meta){if(v.meta.chartId===pair[0])v.meta.height=16;if(v.meta.chartId===pair[2])v.meta.height=57}}
let css=db.css||'';let marker='/*QC-GT-CONTROLS*/';let rule=marker+'#chart-id-'+pair[0]+' .dt-controls{display:none!important}';
let i=css.indexOf(marker);if(i>=0){let j=css.indexOf('/*',i+marker.length);css=css.slice(0,i)+rule+(j>=0?css.slice(j):'')}else css=css+rule;
let rd=await fetch('/api/v1/dashboard/'+pair[1],{method:'PUT',headers:H,body:JSON.stringify({position_json:JSON.stringify(pos),css:css})});console.log('QCGTFIX4',pair[1],rd.status)}})()
