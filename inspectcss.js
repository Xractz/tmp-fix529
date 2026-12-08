(()=>{let tr=[...document.querySelectorAll('#chart-id-528 tr')].find(r=>r.textContent.includes('Summary'));
let td=tr.children[18];
console.log('STYLEATTR',td.getAttribute('style'));
for(let sh of document.styleSheets){try{for(let r of sh.cssRules){
if(r.selectorText&&r.selectorText.includes('528')&&r.selectorText.includes('nth-child(19)'))
console.log('RULE',r.selectorText,r.style.cssText);}}catch(e){}}
})();
