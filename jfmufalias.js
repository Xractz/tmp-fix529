(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let ds=(await(await fetch('/api/v1/dataset/40')).json()).result;
let s=ds.sql;
s=s.split("if(isNull(flag_jf),'MUF',flag_jf) flag_jf").join("if(isNull(h.flag_jf),'MUF',h.flag_jf) flag_jf");
s=s.split("if(isNull(flag_jf),0,1) flag_sort").join("if(isNull(h.flag_jf),0,1) flag_sort");
s=s.split("FROM olap_db.periode_report_hist WHERE").join("FROM olap_db.periode_report_hist h WHERE");
s=s.split("GROUP BY GROUPING SETS((flag_jf,batch,batch_sort),(batch,batch_sort))").join("GROUP BY GROUPING SETS((h.flag_jf,batch,batch_sort),(batch,batch_sort))");
s=s.split("HAVING flag_jf like 'JF_%' OR if(isNull(flag_jf),'MUF',flag_jf)='MUF'").join("HAVING h.flag_jf like 'JF_%' OR isNull(h.flag_jf)");
console.log('ALIAS',ds.sql.length,s.length);
let put=await fetch('/api/v1/dataset/40',{method:'PUT',headers:H,body:JSON.stringify({sql:s})});
console.log('ALIAS put',put.status);
})();
