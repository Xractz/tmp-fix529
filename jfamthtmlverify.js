(()=>{
let root=document.querySelector('#chart-id-539');
let spans=root?[...root.querySelectorAll('span.amtv')]:[];
let tds=root?[...root.querySelectorAll('tbody td')]:[];
console.log('JFAMTHTMLDOM root',!!root,'spans',spans.length,'sample',spans[0]?spans[0].textContent+'|'+spans[0].dataset.v:'none','tdsample',tds[11]?tds[11].textContent.trim()+'|'+tds[11].title:'none');
})();
