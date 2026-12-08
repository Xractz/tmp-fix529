(async()=>{
for(let id of[6,39,40,41,42]){
let d=(await(await fetch('/api/v1/dataset/'+id)).json()).result;
console.log('CF',id,'column_formats',JSON.stringify(d.column_formats).slice(0,300),'verbose_map',JSON.stringify(d.verbose_map).slice(0,200));
}
})();
