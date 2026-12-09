(async()=>{
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
console.log('JF40 len',ds.sql.length);
console.log('JF40 sql',ds.sql);
for(let id of[539,540]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
console.log('CHART',id,ch.slice_name,ch.params);
}
})();
