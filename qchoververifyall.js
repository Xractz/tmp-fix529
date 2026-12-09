(()=>{
for(let id of[527,528,551,552,557,558,560,561]){
let root=document.querySelector('#chart-id-'+id);
if(!root)continue;
let tds=[...root.querySelectorAll('tbody td[title]')];
let sample=tds.find(td=>td.title);
console.log('QCHOVERALL',id,'titled',tds.length,'sample',sample?sample.textContent.trim()+'|'+sample.title:'none');
}
})();
