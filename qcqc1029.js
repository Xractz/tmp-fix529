(async()=>{for(let id of[527,528,551]){let ch=(await(await fetch('/api/v1/chart/'+id)).json()).result;console.log('QCQC',id,ch.query_context?ch.query_context.slice(0,600):null)}})()
