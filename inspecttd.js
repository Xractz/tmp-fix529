(async()=>{
let trs=document.querySelectorAll('#chart-id-551 tbody tr');
for(let i=0;i<6;i++){let td=trs[i].children[2];console.log('TD',i,td.outerHTML.slice(0,220));}
let all=[...document.querySelectorAll('#chart-id-551 tbody td')].filter(x=>x.textContent.trim()==='Total');
console.log('TOTALCELLS',all.length,all.slice(0,3).map(x=>x.outerHTML.slice(0,160)).join(' | '));
})();
