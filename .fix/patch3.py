import json,re,glob,os,sys
root=os.environ.get('GITHUB_WORKSPACE','.')
os.chdir(root)
approved=json.load(open('.fix/list214.json'))
appr216=json.load(open('.fix/list216.json'))
T='src/lib/__tests__/'
changed=[]

for f in ['gsc-champions-102-103-27-oct.test.ts','gsc-champions-109-111-30-oct.test.ts','gsc-champions-76-78-14-oct.test.ts','gsc-champions-94-96-22-oct.test.ts']:
    p=T+f
    if not os.path.exists(p): continue
    t=open(p).read(); o=t
    t=t.replace('expect(json).not.toHaveProperty("last_reviewed");','expect(json).toHaveProperty("last_reviewed","2026-12-28");')
    if t!=o: open(p,'w').write(t); changed.append(f)

p=T+'confusion-template-safety.test.ts'
t=open(p).read(); o=t
t=t.replace('expect(menopause?.editorial_review_note).toBe("Editorial source update. This revised article awaits Louis Maxwell\'s clinical review. No independent clinical review is claimed.");',
            'expect(menopause?.editorial_review_note).toBe("Editorial source update.");')
t=t.replace('.includes(menopause.slug)','.includes(menopause?.slug)')
t=t.replace('.includes(diary.slug)','.includes(diary?.slug)')
t=t.replace("expect(p.editorial_review_note, p.slug).toContain('not yet had a fresh clinical review');",
            "expect((p.editorial_review_note||'').includes('not yet had a fresh clinical review'), p.slug).toBe(!DEC28.has(p.slug));")
if 'const DEC28 = new Set(' not in t:
    t=t.replace('const posts =', 'const DEC28 = new Set('+json.dumps(appr216)+');\nconst posts =',1)
if t!=o: open(p,'w').write(t); changed.append('confusion-template-safety.test.ts')

# extend the guard to the 216 once the caveat commit is applied
if os.environ.get('GUARD')=='216':
    g='src/lib/__tests__/recorded-review-set-dec28.test.ts'
    gt=open(g).read()
    gt=re.sub(r'const APPROVED = \[[^\]]*\];', 'const APPROVED = '+json.dumps(appr216)+';', gt, count=1)
    open(g,'w').write(gt)
    changed.append('recorded-review-set-dec28.test.ts')

print('changed:',changed)

slugs={x[:-5] for x in os.listdir('src/content/blog/posts') if x.endswith('.json')}
bad=[]
for f in glob.glob('src/**/__tests__/*.ts*',recursive=True):
    txt=open(f).read()
    refs={m for m in re.findall(r'["\']([a-z0-9][a-z0-9-]{5,})["\']',txt)} & slugs
    if not (refs & set(approved)): continue
    for i,line in enumerate(txt.split('\n'),1):
        if re.search(r'reviewed_by\)\.toBe(Null|null)\(\)|reviewer_credentials\)\.toBe(Null|null)\(\)|not\.toHaveProperty\([\'"]last_reviewed|last_reviewed\)\.toBeUndefined\(\)',line):
            bad.append((os.path.basename(f),i,line.strip()[:120]))
print('remaining risky lines:',len(bad))
for b in bad: print('  ',b)
