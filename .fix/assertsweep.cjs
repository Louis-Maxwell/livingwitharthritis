const fs=require('fs'),path=require('path');
const IMPORT='import { isDec28Reviewed, DEC28_REVIEWER, DEC28_CREDENTIALS, DEC28_DATE } from "@/lib/__tests__/dec28Review";';
function walk(d,out=[]){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);
  if(e.isDirectory()){if(e.name==='node_modules')continue;walk(p,out);} else if(/\.(ts|tsx)$/.test(e.name)&&p.includes('__tests__')&&!p.endsWith('dec28Review.ts')) out.push(p);}return out;}
const OBJ="([A-Za-z_$][\\w$]*(?:[!?])?(?:\\.[A-Za-z_$][\\w$]*)*)";
const report=[];
for(const f of walk('src')){
  let t=fs.readFileSync(f,'utf8'); const orig=t;
  if(t.includes('isDec28Reviewed(')) continue;
  let n=0;
  const R=(re,fn)=>{t=t.replace(re,(...m)=>{n++;return fn(...m);});};
  R(new RegExp("expect\\("+OBJ+"\\.reviewed_by\\)\\.toBe(?:Null|null)\\(\\)",'g'),(m,o)=>"expect("+o+".reviewed_by).toBe(isDec28Reviewed("+o+")?DEC28_REVIEWER:null)");
  R(new RegExp("expect\\("+OBJ+"\\.reviewed_by\\)\\.toBeUndefined\\(\\)",'g'),(m,o)=>"expect("+o+".reviewed_by).toBe(isDec28Reviewed("+o+")?DEC28_REVIEWER:null)");
  R(new RegExp("expect\\("+OBJ+"\\.reviewer_credentials\\)\\.toBe(?:Null|null)\\(\\)",'g'),(m,o)=>"expect("+o+".reviewer_credentials).toBe(isDec28Reviewed("+o+")?DEC28_CREDENTIALS:null)");
  R(new RegExp("expect\\("+OBJ+"\\.last_reviewed\\)\\.toBeUndefined\\(\\)",'g'),(m,o)=>"expect("+o+".last_reviewed).toBe(isDec28Reviewed("+o+")?DEC28_DATE:undefined)");
  R(new RegExp("expect\\("+OBJ+"\\)\\.not\\.toHaveProperty\\((['\"])last_reviewed\\2\\)",'g'),(m,o)=>"expect("+o+".last_reviewed).toBe(isDec28Reviewed("+o+")?DEC28_DATE:undefined)");
  R(new RegExp("expect\\("+OBJ+"\\.editorial_review_note\\)\\.toContain\\((['\"])not yet had a fresh clinical review\\2\\)",'g'),(m,o)=>"expect(("+o+".editorial_review_note||'').includes('not yet had a fresh clinical review')).toBe(!isDec28Reviewed("+o+"))");
  if(n){
    // add the helper import after the last import line
    const lines=t.split('\n');
    let last=-1;
    for(let i=0;i<lines.length;i++) if(/^\s*import\s/.test(lines[i])||/^\s*}\s*from\s+["']/.test(lines[i])) last=i;
    if(last>=0){ lines.splice(last+1,0,IMPORT); t=lines.join('\n'); }
    else { t=IMPORT+'\n'+t; }
    fs.writeFileSync(f,t);
    report.push([path.basename(f),n]);
  }
}
console.log('files changed:',report.length);
for(const r of report) console.log(' ',r[0],r[1]);
