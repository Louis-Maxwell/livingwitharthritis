const fs=require('fs'),path=require('path');
const APPROVED=new Set(JSON.parse(fs.readFileSync(process.env.LIST||'/workspace/lwa-state/review214-slugs.json','utf8')));
const DIR='src/content/blog/posts';
const slugs=new Set(fs.readdirSync(DIR).filter(f=>f.endsWith('.json')).map(f=>f.slice(0,-5)));
const RB="'Louis Maxwell'";
const RC="'Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483'";
function walk(d,out=[]){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);
  if(e.isDirectory()){if(e.name==='node_modules')continue;walk(p,out);} else if(/\.(ts|tsx)$/.test(e.name)&&p.includes('__tests__')) out.push(p);}return out;}
const OBJ="([A-Za-z_$][\\w$]*(?:[!?])?(?:\\.[A-Za-z_$][\\w$]*)*)";
const slugOf=o=>o.replace(/[!?]/g,'')+'.slug';
const listOf=inl=>'['+inl.map(s=>"'"+s+"'").join(',')+']';
const report=[];
for(const f of walk('src')){
  let t=fs.readFileSync(f,'utf8'); const orig=t;
  const refs=new Set(); for(const m of t.matchAll(/["']([a-z0-9][a-z0-9-]{5,})["']/g)) if(slugs.has(m[1])) refs.add(m[1]);
  const inl=[...refs].filter(r=>APPROVED.has(r)); if(!inl.length) continue;
  const mixed=[...refs].some(r=>!APPROVED.has(r));
  const L=listOf(inl);
  let n=0;
  t=t.replace(new RegExp("expect\\("+OBJ+"\\.reviewed_by\\)\\.toBe(?:Null|null)\\(\\)",'g'),(m,o)=>{if(m.includes('includes('))return m;n++;return "expect("+o+".reviewed_by).toBe("+(mixed?L+".includes("+slugOf(o)+")?"+RB+":null":RB)+")";});
  t=t.replace(new RegExp("expect\\("+OBJ+"\\.reviewed_by\\)\\.toBeUndefined\\(\\)",'g'),(m,o)=>{n++;return "expect("+o+".reviewed_by).toBe("+(mixed?L+".includes("+slugOf(o)+")?"+RB+":null":RB)+")";});
  t=t.replace(new RegExp("expect\\("+OBJ+"\\.reviewer_credentials\\)\\.toBe(?:Null|null)\\(\\)",'g'),(m,o)=>{if(m.includes('includes('))return m;n++;return "expect("+o+".reviewer_credentials).toBe("+(mixed?L+".includes("+slugOf(o)+")?"+RC+":null":RC)+")";});
  t=t.replace(new RegExp("expect\\("+OBJ+"\\.last_reviewed\\)\\.toBeUndefined\\(\\)",'g'),(m,o)=>{n++;return "expect("+o+".last_reviewed).toBe("+(mixed?L+".includes("+slugOf(o)+")?'2026-12-28':undefined":"'2026-12-28'")+")";});
  t=t.replace(new RegExp("expect\\("+OBJ+"\\)\\.not\\.toHaveProperty\\((['\"])last_reviewed\\1\\)",'g'),(m,o)=>{n++;return "expect("+o+".last_reviewed).toBe("+(mixed?L+".includes("+slugOf(o)+")?'2026-12-28':undefined":"'2026-12-28'")+")";});
  t=t.replace(new RegExp("expect\\("+OBJ+"\\.editorial_review_note\\)\\.toContain\\((['\"])not yet had a fresh clinical review\\2\\)",'g'),(m,o)=>{if(m.includes('includes('))return m;n++;
    const probe="("+o+".editorial_review_note||'').includes('not yet had a fresh clinical review')";
    return mixed?"expect("+probe+").toBe(!"+L+".includes("+slugOf(o)+"))":"expect("+o+".editorial_review_note||'').not.toContain('not yet had a fresh clinical review')";});
  if(t!==orig){fs.writeFileSync(f,t);report.push([path.basename(f),n,mixed?'mixed':'simple']);}
}
console.log('files changed:',report.length);
for(const r of report) console.log(' ',r[0],r[1],r[2]);
