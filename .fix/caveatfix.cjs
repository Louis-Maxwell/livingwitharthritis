const fs=require('fs');
const SLUGS=['activity-diary-arthritis-frailty-uk','hospital-appointments-frailty-arthritis-uk'];
const NAME='Louis Maxwell';
const CREDS='Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483';
const REC='2026-12-28';
const DROP=[
 /ha(?:s|ve) not (?:yet )?had a fresh (?:independent )?clinical review/i,
 /has not had a fresh clinical review recorded/i,
 /awaiting (?:a |the )?(?:separate )?(?:qualified )?(?:benefits and )?clinical review/i,
 /awaits Louis Maxwell'?s (?:final )?clinical review/i,
 /is awaiting Louis Maxwell'?s (?:final )?clinical review/i,
 /(?:no|no new) (?:independent )?clinical review is claimed/i,
 /no clinical review is claimed/i,
 /earlier (?:author )?(?:self-?)?review dates do not attest/i,
 /this is not (?:an )?(?:independent )?clinical (?:sign-off|review)/i,
 /independent clinical review has not been done/i,
];
for(const s of SLUGS){
  const p=`src/content/blog/posts/${s}.json`;
  const j=JSON.parse(fs.readFileSync(p,'utf8'));
  j.reviewed_by=NAME;
  j.reviewer_credentials=CREDS;
  j.last_reviewed=REC;
  const n=(j.editorial_review_note||'').trim();
  if(n){
    const kept=n.split(/(?<=[.!?])\s+/).filter(x=>!DROP.some(r=>r.test(x))).join(' ').trim();
    if(kept) j.editorial_review_note=kept; else delete j.editorial_review_note;
  }
  fs.writeFileSync(p, JSON.stringify(j,null,2)+'\n');
  console.log(s, 'reviewed_by=',j.reviewed_by,'last_reviewed=',j.last_reviewed,'note=',(j.editorial_review_note||'<none>').slice(0,90));
}
