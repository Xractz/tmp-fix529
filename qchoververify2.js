(()=>{
for(let id of[527,528]){
let root=document.querySelector('#chart-id-'+id);
let tds=root?[...root.querySelectorAll('tbody td')]:[];
console.log('QCHOVERDOM2',id,'root',!!root,'tds',tds.length,'titled',tds.filter(td=>td.title).length,'sample',tds.slice(0,3).map(td=>td.textContent.trim()+'|'+td.title).join(' ; '));
}
})();
