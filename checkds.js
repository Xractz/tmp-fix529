(async()=>{
for(let id of[177,170,173]){
let r=await fetch('/api/v1/dashboard/'+id+'/datasets');
let t=await r.text();
console.log('DSERR',id,r.status,t.slice(0,600));
}
})();
