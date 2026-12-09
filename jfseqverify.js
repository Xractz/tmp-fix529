(async()=>{
for(let id of[540,539]){
let root=document.querySelector('#chart-id-'+id);
let rows=root?[...root.querySelectorAll('tbody tr')]:[];
console.log('JFSEQ',id,rows.length,rows.slice(0,18).map(r=>r.children[1].textContent.trim()).join(','));
}
let db=(await(await fetch('/api/v1/dashboard/173')).json()).result;
console.log('JFSEQ cssfix',(db.css||'').includes('JF-HOVER-FIX2'));
})();
