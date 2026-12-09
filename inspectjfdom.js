(async()=>{
for(let id of[540,539]){
let root=document.querySelector('#chart-id-'+id);
console.log('JFDOM',id,root?root.innerHTML.slice(0,300):'none');
let tables=root?root.querySelectorAll('table'):[];
console.log('JFTABLES',id,tables.length);
tables.forEach((t,i)=>{
let th=[...t.querySelectorAll('th')].map(x=>Math.round(x.getBoundingClientRect().width));
let td=[...t.querySelectorAll('tbody tr:first-child td')].map(x=>Math.round(x.getBoundingClientRect().width));
console.log('JFWIDTH',id,i,'table',Math.round(t.getBoundingClientRect().width),'th',th.join(','),'td',td.join(','));
});
}
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
console.log('JFSQL len',ds.sql.length);
console.log('JFSQL',ds.sql);
})();
