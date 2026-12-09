(()=>{
for(let id of[539,540]){
let root=document.querySelector('#chart-id-'+id);
let td=root?root.querySelector('tbody tr:nth-child(5) td:nth-child(3)'):null;
console.log('JFHOVER cell',id,td?td.textContent.trim()+'|title='+td.title+'|overflow='+getComputedStyle(td).overflow:'none');
let el=td;
for(let i=0;el&&i<8;i++){
let cs=getComputedStyle(el);
console.log('JFHOVER anc',id,i,el.tagName,el.className,cs.overflow,cs.overflowX,cs.overflowY,cs.position,cs.zIndex);
el=el.parentElement;
}
}
})();
