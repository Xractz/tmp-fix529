(async()=>{let ds=(await(await fetch('/api/v1/dataset/39')).json()).result;let i=ds.sql.indexOf('area_cluster_label');console.log('QCSQL2',ds.sql.slice(i-250,i+250))})()
