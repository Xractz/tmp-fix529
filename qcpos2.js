(async()=>{let db=(await(await fetch('/api/v1/dashboard/170')).json()).result;let pos=JSON.parse(db.position_json);window.qcpos=pos;console.log('QCPOS2 keys',Object.keys(pos).join(','))})()
