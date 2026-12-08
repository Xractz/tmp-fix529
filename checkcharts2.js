(async()=>{
for(let id of[527,528,529,539,540,551,552,553]){
let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;
let p={};try{p=JSON.parse(ch.params)}catch(e){}
console.log('CH',id,ch.slice_name,'dsid',JSON.stringify(ch.datasource_id),'dstype',ch.datasource_type,'pdatasource',JSON.stringify(p.datasource),'owners',JSON.stringify(ch.owners).slice(0,120));
}
for(let id of[39,40,41,42]){
let d=(await(await fetch('/api/v1/dataset/'+id)).json()).result;
console.log('DSOWN',id,JSON.stringify(d.owners).slice(0,200),'db',JSON.stringify(d.database).slice(0,200));
}
})();
