(async()=>{
let ds=(await(await fetch('/api/v1/dataset/42')).json()).result;
let s=ds.sql;
let idx=0,n=0;
while(true){
let i=s.indexOf('transform(',idx);
if(i<0)break;
console.log('TRANS',n,i,s.slice(i,i+180));
idx=i+10;n++;
}
console.log('SEG1',s.slice(4300,5000));
console.log('SEG2',s.slice(8500,9250));
})();
