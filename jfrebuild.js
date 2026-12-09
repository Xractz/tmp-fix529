(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let items=[['kol2',"bucket_dpd_proyeksi_2>='02.' and bucket_dpd_proyeksi_2<'05.'"],['130',"bucket_dpd_proyeksi_2 like '02.%'"],['3160',"bucket_dpd_proyeksi_2 like '03.%'"],['6190',"bucket_dpd_proyeksi_2 like '04.%'"],['npl',"bucket_dpd_proyeksi_2>='05.' and bucket_dpd_proyeksi_2<'09.'"],['91120',"bucket_dpd_proyeksi_2 like '05.%'"],['121150',"bucket_dpd_proyeksi_2 like '06.%'"],['151180',"bucket_dpd_proyeksi_2 like '07.%'"],['180up',"bucket_dpd_proyeksi_2 like '08.%'"],['tot',"bucket_dpd_proyeksi_2>='01.' and bucket_dpd_proyeksi_2<'09.'"]];
function branch(per,tm){
let lm="least(toStartOfMonth("+tm+")-1,"+tm+"-toIntervalDay(least(toDayOfMonth(addMonths(toStartOfMonth("+tm+"),1)-1),toDayOfMonth(toStartOfMonth("+tm+")-1))))";
let sums=[];
for(let side of['tm','lm']){
let cond=side==='tm'?("periode_report="+tm):("periode_report!="+tm);
for(let it of items)sums.push("round(sumIf(ifNull(os2,0),"+cond+" and "+it[1]+")/1000000) "+side+"_"+it[0]);
}
return "SELECT "+per+" periode,if(flag_jf='','MUF',flag_jf) flag_jf,if(flag_jf='',0,1) flag_sort,concat(formatDateTime(batch_end_time,'%H'),'.',formatDateTime(batch_end_time,'%i')) batch,formatDateTime(batch_end_time,'%H%i') batch_sort,"+sums.join(',')+" FROM olap_db.periode_report_hist WHERE periode_report IN("+tm+","+lm+") AND bucket_dpd_proyeksi_2>='01.' AND bucket_dpd_proyeksi_2<'09.' GROUP BY GROUPING SETS((flag_jf,batch,batch_sort),(batch,batch_sort)) HAVING flag_jf like 'JF_%' OR flag_jf=''";
}
let max="(select max(periode_report) from olap_db.periode_report_hist)";
let sql="{% set p=filter_values('periode')%}{% if p%}{% set tm=p[0][:4]~'-'~p[0][4:6]~'-'~p[0][6:8]%}"+branch("'{{p[0]}}'","toDate('{{tm}}')")+"{% else %}"+branch("(select replaceAll(toString(max(periode_report)),'-','') from olap_db.periode_report_hist)",max)+"{% endif %}";
let bal=0;for(let ch of sql){if(ch==='(')bal++;if(ch===')')bal--;}
console.log('JFREBUILD len',sql.length,'bal',bal);
let put=await fetch('/api/v1/dataset/40',{method:'PUT',headers:H,body:JSON.stringify({sql:sql})});
console.log('JFREBUILD put',put.status);
})();
