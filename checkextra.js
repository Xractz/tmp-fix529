(async()=>{
for(let id of[39,40,41,42]){
let d=(await(await fetch('/api/v1/dataset/'+id)).json()).result;
console.log('DSTOP',id,Object.keys(d).map(k=>k+':'+(Array.isArray(d[k])?'list':typeof d[k])).join(' '));
for(let c of d.columns||[])if(c.extra)console.log('COLEXTRA',id,c.column_name,JSON.stringify(c.extra).slice(0,200));
for(let m of d.metrics||[])if(m.extra)console.log('METEXTRA',id,m.metric_name,JSON.stringify(m.extra).slice(0,200));
}
})();
