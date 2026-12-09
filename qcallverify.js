(()=>{
for(let id of[527,528,551,552,557,558,560,561]){
let root=document.querySelector('#chart-id-'+id);
if(!root){console.log('QCALLV',id,'absent');continue}
let spans=root.querySelectorAll('span.amtv[title]');
let titled=root.querySelectorAll('tbody td[title]');
let dn=root.querySelector('tbody td:has(>span.dn)');
let dp=root.querySelector('tbody td:has(>span.dp)');
let foot=root.querySelector('tfoot tr');
console.log('QCALLV',id,'spans',spans.length,'titledtd',titled.length,'sample',spans[0]?spans[0].title:'-',titled[0]?titled[0].title:'-','dnbg',dn?getComputedStyle(dn).backgroundColor:'-','dpbg',dp?getComputedStyle(dp).backgroundColor:'-','foot',foot?[...foot.children].slice(0,3).map(x=>x.textContent.trim()).join('|'):'-');
}
})();
