const G=require("./gen.js");const re=new RegExp(process.argv[2]);const seen=new Set();
for(const [k,t] of Object.entries(G.TABLES)){if(seen.has(t.rows)||!re.test(k))continue;seen.add(t.rows);
 const r0=t.rows[0];let fq="",rq="";try{const src=G.G[k];}catch(e){}
 console.log(`## ${k} (${t.rows.length}) fact: ${t.fact(t.rows[0])}`);
 t.rows.forEach((r,i)=>console.log(`${i}|${r[0]}|${r[1]}${Array.isArray(r[2])?"|"+r[2].join(" / "):r[2]?"|#"+r[2]:""}`));}
