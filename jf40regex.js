(async()=>{
let s=(await(await fetch('/api/v1/dataset/40')).json()).result.sql;
let pats=[/SELECT.{0,260}/g,/WHERE.{0,420}/g,/GROUP BY.{0,220}/g,/flag_jf.{0,80}/g];
for(let p of pats){let m=s.match(p);console.log('MATCH',p,m&&m.length);(m||[]).forEach((x,i)=>console.log(i,x));}
})();
