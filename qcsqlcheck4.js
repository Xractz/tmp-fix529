(async()=>{let ds=(await(await fetch('/api/v1/dataset/39')).json()).result;let i=ds.sql.indexOf('ZZ Grand Total');console.log('QCSQL4',ds.sql.slice(i-200,i+200))})()
