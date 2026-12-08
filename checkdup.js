(async()=>{
for(let id of[6,39,40,41,42]){
let d=(await(await fetch('/api/v1/dataset/'+id)).json()).result;
for(let k of['columns','metrics']){
let seen={},dup=[];
for(let x of d[k]||[]){let n=x.column_name||x.metric_name;if(seen[n])dup.push(n);seen[n]=1;}
console.log('DUP',id,k,JSON.stringify(dup));
}
console.log('OWNERS2',id,JSON.stringify(d.owners),'tags',JSON.stringify(d.tags));
}
})();
