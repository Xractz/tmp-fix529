(async()=>{let r=await fetch('/api/v1/chart/data?form_data='+encodeURIComponent(JSON.stringify({slice_id:527}))+'&dashboard_id=170');console.log('QCGET',r.status,(await r.text()).slice(0,800))})()
