(async()=>{
let ch=(await(await fetch('/api/v1/chart/551')).json()).result;
let p=JSON.parse(ch.params);
console.log('CF',JSON.stringify(p.conditional_formatting).slice(0,600));
console.log('CC',JSON.stringify(p.column_config.mufnet_label));
})();
