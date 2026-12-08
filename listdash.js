(async()=>{
let r=await fetch('/api/v1/dashboard/?q=(page:0,page_size:100)');
let j=await r.json();
console.log('DASHLIST',r.status,j.count,(j.result||[]).map(d=>d.id+':'+d.dashboard_title).join(' | ').slice(0,1500));
for(let d of(j.result||[]).slice(0,30)){
let rr=await fetch('/api/v1/dashboard/'+d.id+'/datasets');
console.log('DSEND2',d.id,rr.status);
}
})();
