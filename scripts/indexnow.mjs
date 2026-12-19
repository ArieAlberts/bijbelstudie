// Notify IndexNow participants such as Bing (this is not an OpenAI/ChatGPT search submission)
// of every URL in the live sitemap. Runs after deploy; never fails the workflow.
const site = 'https://www.parasja.nl';
const key = 'e0995e195501bfb5d3b5908638a230f0';

try {
  const sitemap = await (await fetch(site + '/sitemap.xml')).text();
  const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).filter(url => url.startsWith(site + '/'));
  if (!urlList.length) throw new Error('no canonical URLs in live sitemap');
  const verification = await fetch(`${site}/${key}.txt`);
  if (!verification.ok || (await verification.text()).trim() !== key)
    throw new Error('IndexNow verification key is not available on the live site');
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList })
  });
  if (!res.ok) throw new Error(`IndexNow rejected URL batch: HTTP ${res.status}`);
  console.log(`IndexNow: ${urlList.length} sitemap URLs accepted for notification, HTTP ${res.status}`);
} catch (err) {
  console.warn('IndexNow submission skipped:', err.message);
}

// Independent post-deploy availability diagnostic (never evidence of search indexation).
await import('./verify-live-frame.mjs');
