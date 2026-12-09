(async()=>{
let c=await(await fetch('/api/v1/security/csrf_token/')).json();
let H={'Content-Type':'application/json','X-CSRFToken':c.result};
let sql="select distinct area,branch,mufnet from olap_db.periode_report_hist where periode_report=(select max(periode_report) from olap_db.periode_report_hist) and bucket_dpd_proyeksi_2>='01.' and bucket_dpd_proyeksi_2<'09.' order by area,branch,mufnet";
let r=await fetch('/api/v1/sqllab/execute/',{method:'POST',headers:H,body:JSON.stringify({database_id:1,sql:sql,runAsync:false,select_as_cta:false,queryLimit:1000})});
let j=await r.json();
let rows=j.data||[];
console.log('CENTER rows',r.status,rows.length);
if(!rows.length)return;
let ds=(await(await fetch('/api/v1/dataset/42')).json()).result;
let s=ds.sql;
let starts=[];let idx=0;
while(true){let i=s.indexOf('transform(',idx);if(i<0)break;starts.push(i);idx=i+10;}
console.log('CENTER transforms',starts.join(','));
function arraysAt(start){
let out=[];let i=start;
while(out.length<2){
let a=s.indexOf('[',i);let depth=0;let q=false;
for(let k=a;k<s.length;k++){
let ch=s[k];
if(ch==="'")q=!q;
if(!q&&ch==='[')depth++;
if(!q&&ch===']'){depth--;if(depth===0){out.push([a,k]);i=k+1;break;}}
}
}
return out;
}
function parseArr(span){
let txt=s.slice(span[0]+1,span[1]);
let vals=[];let re=/'((?:[^']|'')*)'/g;let m;
while((m=re.exec(txt)))vals.push(m[1].replace(/''/g,"'"));
return vals;
}
function fmt(vals){return '['+vals.map(v=>"'"+v.replace(/'/g,"''")+"'").join(',')+']';}
let t1=arraysAt(starts[1]),t2=arraysAt(starts[2]),t4=arraysAt(starts[4]);
let areas=parseArr(t1[0]);
let branches=parseArr(t4[0]);
console.log('CENTER areas',areas.length,areas.join('|'));
console.log('CENTER branches',branches.length);
let midBranch=[],midMufnet=[];
for(let area of areas){
let seq=[];
let brs=[...new Set(rows.filter(x=>x.area===area).map(x=>x.branch))].sort();
for(let b of brs){
let ms=rows.filter(x=>x.area===area&&x.branch===b).map(x=>x.mufnet).sort();
for(let m of ms)seq.push([b,m]);
seq.push([b,'']);
}
seq.push(['','']);
let mid=seq[Math.floor((seq.length-1)/2)];
midBranch.push(mid[0]);midMufnet.push(mid[1]);
console.log('CENTER area',area,seq.length,mid.join('/'));
}
let branchMid=[];
for(let b of branches){
let ms=[...new Set(rows.filter(x=>x.branch===b).map(x=>x.mufnet))].sort();
branchMid.push(ms.length?ms[Math.min(ms.length-1,Math.floor(ms.length/2))]:'');
}
let reps=[
[t1[1],fmt(midBranch)],
[t2[1],fmt(midMufnet)],
[t4[1],fmt(branchMid)]
].sort((a,b)=>b[0][0]-a[0][0]);
let news=s;
for(let rep of reps)news=news.slice(0,rep[0][0])+rep[1]+news.slice(rep[0][1]+1);
console.log('CENTER sql',s.length,news.length);
let put=await fetch('/api/v1/dataset/42',{method:'PUT',headers:H,body:JSON.stringify({sql:news})});
console.log('CENTER put',put.status);
})();
