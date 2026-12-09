(async()=>{
let ds=(await(await fetch('/api/v1/dataset/42')).json()).result;
let s=ds.sql;
console.log('DS42 len',s.length);
for(let k of['area_label','branch_ibam','mufnet_label']){
let i=s.indexOf(k);
console.log('LABEL',k,i,s.slice(Math.max(0,i-500),i+100));
}
})();
