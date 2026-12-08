(()=>{let tr=[...document.querySelectorAll('#chart-id-528 tr')].find(r=>r.textContent.includes('Summary'));
let td=tr.children[18];
console.log('TD',td.textContent,td.parentElement.parentElement.tagName);
for(let sh of document.styleSheets){try{for(let r of sh.cssRules){
if(r.selectorText&&r.style.cssText.includes('244')){
let sel=r.selectorText.split('::')[0];
try{if(td.matches(sel))console.log('MATCH',r.selectorText,r.style.cssText);}catch(e){}}}}catch(e){}}
})();
