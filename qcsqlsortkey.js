(async()=>{let ds=(await(await fetch('/api/v1/dataset/39')).json()).result;let i=ds.sql.indexOf('sort_key');console.log('QCSK',ds.sql.slice(i-120,i+40))})()
