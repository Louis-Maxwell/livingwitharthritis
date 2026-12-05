const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://livingwitharthritis.org.uk/', { waitUntil: 'networkidle', timeout: 60000 }).catch(()=>{});
  await page.waitForTimeout(3000);
  await page.route('https://livingwitharthritis.org.uk/__axe.js', route => route.fulfill({ path: '/downloads/lwa-audit/node_modules/axe-core/axe.min.js', contentType: 'application/javascript' }));
  await page.addScriptTag({ url: 'https://livingwitharthritis.org.uk/__axe.js' });
  const res = await page.evaluate(async () => {
    const r = await window.axe.run(document, { resultTypes: ['violations'] });
    return r.violations.map(v => ({
      id: v.id, impact: v.impact, description: v.description,
      nodes: v.nodes.map(n => ({ target: n.target, summary: (n.failureSummary||'').split('\n')[0], html: (n.html||'').slice(0,200) }))
    }));
  });
  console.log(JSON.stringify(res, null, 1));
  await browser.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
