import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {normaliseRouteSchemaEntries} from '../routeSchema';
import faqs from '../../data/priorityPageFaqs.json';
describe('three priority pages schema truth',()=>{
 it('ships only one static root identity pair and no legacy search action',()=>{
  const html=readFileSync('index.html','utf8');
  const scripts=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
  const nodes=scripts.flatMap(n=>n['@graph']||[n]);
  expect(nodes.filter(n=>n['@id']==='https://livingwitharthritis.org.uk/#organization')).toHaveLength(1);
  expect(nodes.filter(n=>n['@id']==='https://livingwitharthritis.org.uk/#website')).toHaveLength(1);
  expect(JSON.stringify(nodes)).not.toContain('SearchAction');
 });
 for(const route of ['/guides/exercise','/resources/pip-evidence-diary','/arthritis-flare-ups'])it(route+' keeps one page and FAQ with technical update only',()=>{
  const result=normaliseRouteSchemaEntries([{'@type':'MedicalWebPage',datePublished:'2099-01-01',lastReviewed:'2099-01-01',reviewedBy:{name:'Unsupported'}},{'@type':'WebPage'},{'@type':'FAQPage',mainEntity:[]},{'@type':'FAQPage',mainEntity:[]}],route);
  expect(result.filter(Boolean)).toHaveLength(2);expect(result[0]).toMatchObject({dateModified:'2026-11-28'});expect(result[0]).not.toHaveProperty('datePublished');expect(result[0]).toMatchObject({lastReviewed:'2026-12-27'});expect(normaliseRouteSchemaEntries(result,route)).toEqual(result);
 });
 it('uses the full main FAQ and non-conflicting supplemental questions without duplicate question keys',()=>{expect(faqs['/guides/exercise']).toHaveLength(6);expect(faqs['/arthritis-flare-ups']).toHaveLength(9)});
});
