(async()=>{
for(let id of[170,179,177,180]){
let d=(await(await fetch('/api/v1/dashboard/'+id)).json()).result;
console.log('POS',id,d.position_json.slice(0,900));
console.log('CHARTS',id,JSON.stringify(d.charts));
}
})();
