const fs=require('fs');
const DIR=process.env.DIR||'src/content/blog/posts';
const APPROVED=JSON.parse(fs.readFileSync(process.env.LIST||'/tmp/list.json','utf8'));
// Sentences that state the article has NOT been clinically reviewed: false once the 28 Dec review is recorded.
const DROP=[
 /has not (yet )?had a fresh (independent )?clinical review/i,
 /has not had a fresh clinical review recorded/i,
 /has not had a fresh clinical review/i,
 /awaiting (a |the )?(separate )?(qualified )?(benefits and )?clinical review/i,
 /awaits Louis Maxwell'?s (final )?clinical review/i,
 /is awaiting Louis Maxwell'?s (final )?clinical review/i,
 /(no|no new) (independent )?clinical review is claimed/i,
 /no clinical review is claimed/i,
 /earlier (author )?(self-?)?review dates do not attest/i,
 /earlier self-review dates do not attest/i,
 /this is not (an )?(independent )?clinical (sign-off|review)/i,
 /independent clinical review has not been done/i,
 /limited correction sits within an updated draft that has not yet had a fresh clinical review/i,
];
// Sentences kept even though they mention review: they describe the original version, a self-review, a publication approval or a benefits/legal check.
const KEEP=[
 /^original version clinically reviewed/i,
 /^author self-review by/i,
 /^self-review date\s*:/i,
 /^this records approval of the draft/i,
 /^reviewed for publication/i,
 /benefits or legal review/i,
];
let added=0,notesRewritten=0,notesRemoved=0,untouched=0; const out=[];
for(const s of APPROVED){
  const p=`${DIR}/${s}.json`; let t=fs.readFileSync(p,'utf8'); const before=t;
  if(!/"last_reviewed"\s*:/.test(t)){
    const r=t.replace(/("reviewer_credentials"\s*:\s*"(?:[^"\\]|\\.)*",\n)/, '$1  "last_reviewed": "2026-12-28",\n');
    if(r!==t){t=r;added++;}
  } else {
    t=t.replace(/"last_reviewed"\s*:\s*(?:null|"(?:[^"\\]|\\.)*")/, '"last_reviewed": "2026-12-28"');
  }
  const m=t.match(/"editorial_review_note"\s*:\s*"((?:[^"\\]|\\.)*)"/);
  if(m){
    const note=JSON.parse('"'+m[1]+'"');
    const kept=[];
    for(let x of note.split(/(?<=[.!?])\s+/)){
      x=x.trim(); if(!x) continue;
      if(KEEP.some(r=>r.test(x))){ kept.push(x); continue; }
      if(DROP.some(r=>r.test(x))){
        // keep a leading disclosure clause such as "Editorial source check: 25 November 2026"
        const cut=x.split(/;\s*/)[0];
        if(/^editorial (source|evidence)( and wording)? check\s*:/i.test(cut) && !DROP.some(r=>r.test(cut))) kept.push(cut.replace(/[;,]?\s*$/,'')+'.');
        continue;
      }
      kept.push(x);
    }
    const joined=kept.join(' ').trim();
    if(joined!==note){
      if(!joined){
        let r=t.replace(/[ \t]*"editorial_review_note"\s*:\s*"(?:[^"\\]|\\.)*",?\n/,'');
        try{JSON.parse(r);}catch(e){ r=r.replace(/,\n(\s*\}\s*)$/, '\n$1'); }
        t=r; notesRemoved++;
      } else {
        t=t.replace(m[0], '"editorial_review_note": '+JSON.stringify(joined)); notesRewritten++;
      }
      out.push([s,note,joined]);
    }
  }
  JSON.parse(t);
  if(t!==before) fs.writeFileSync(p,t); else untouched++;
}
console.log(JSON.stringify({added,notesRewritten,notesRemoved,untouched}));
if(process.env.SHOW) for(const [s,a,b] of out) console.log('\n### '+s+'\n B: '+a+'\n A: '+(b||'<removed>'));
