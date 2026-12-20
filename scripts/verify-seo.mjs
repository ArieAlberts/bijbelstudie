import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { findScheduledStudy, upcomingShabbatIso } from '../src/utils/weekly-parasha.js';
import { viewFromLocation, languageDestination } from '../src/utils/site-navigation.js';

const root = path.resolve('dist');
const site = 'https://www.parasja.nl';
const requiredFiles = ['index.html', 'nl/index.html', 'en/index.html', 'sitemap.xml',
  'robots.txt', 'llms.txt', '404.html', 'e0995e195501bfb5d3b5908638a230f0.txt'];
for (const name of requiredFiles) {
  assert.ok(fs.existsSync(path.join(root, name)), 'Missing build output: ' + name);
}

// Deep-linked English method views must open the method, and handbook step
// links must open the worksheet. A language switch keeps the matching study.
for (const hash of ['#method', '#explanation', '#example', '#appendices', '#methode']) {
  assert.equal(viewFromLocation(hash, '/en/'), 'method');
}
assert.equal(viewFromLocation('#stap-9', '/nl/'), 'worksheet');
assert.equal(viewFromLocation('#snel-2', '/en/'), 'worksheet');
assert.equal(viewFromLocation('', '/nl/parasjot/noach/', 'worksheet'), 'worksheet');
assert.equal(languageDestination('https://www.parasja.nl/en/parasjot/noach/', 'en', '?mode=study', '#werkblad'),
  '/en/parasjot/noach/?mode=study#worksheet');
assert.equal(languageDestination('https://www.parasja.nl/nl/handleiding.html', 'nl', '', '#hoofdstuk-4'),
  '/nl/handleiding.html#hoofdstuk-4');
assert.equal(languageDestination(null, 'nl'), '/nl/');

// Dates must come from the actual Shabbat schedule, not the CMS publication date.
assert.equal(upcomingShabbatIso(new Date('2026-10-23T16:00:00Z')), '2026-10-24');
assert.equal(upcomingShabbatIso(new Date('2026-10-24T16:00:00Z')), '2026-10-24');
assert.equal(upcomingShabbatIso(new Date('2026-10-25T12:00:00Z')), '2026-10-31');
const fixtures = [
  { id: 'noach', published_at: '2026-10-17', shabbat_date: '2026-10-17' },
  { id: 'lech-lecha', published_at: '2026-10-18', shabbat_date: '2026-10-24' },
  { id: 'undated', published_at: '2026-10-24' }
];
assert.equal(findScheduledStudy(fixtures, new Date('2026-10-23T12:00:00Z'))?.id, 'lech-lecha');
assert.equal(findScheduledStudy(fixtures, new Date('2026-10-26T12:00:00Z')), null);
assert.equal(findScheduledStudy([{ id: 'yaml-date', shabbat_date: new Date('2026-10-24T00:00:00Z') }],
  new Date('2026-10-23T12:00:00Z'))?.id, 'yaml-date');

const xml = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
assert.match(xml, /<urlset\b/, 'Invalid sitemap document');
const sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Duplicate sitemap URL');
for (const match of xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
  assert.match(match[1], /^\d{4}-\d{2}-\d{2}$/, 'Sitemap lastmod must be ISO date');
}
const urls = new Set(sitemapUrls);
const staticRoutes = [
  '/', '/nl/', '/en/',
  '/nl/lezer.html', '/en/reader.html',
  '/nl/handleiding.html', '/en/handbook.html',
  '/nl/contact.html', '/en/contact.html',
  '/nl/privacy.html', '/en/privacy.html',
  '/nl/parasjot/', '/en/parasjot/',
  '/nl/artikelen/', '/en/artikelen/',
  '/nl/het-frame/', '/en/the-frame/', '/frame/', '/frame/en/',
  '/frame/installeren/', '/frame/en/install/',
  '/frame/testen/', '/frame/en/test/'
];
for (const route of staticRoutes) {
  assert.ok(urls.has(site + route), 'Important static URL missing from sitemap: ' + route);
}

// Every published reading, article, series and overview must be in the sitemap.
// Admin, confirmation and meta-refresh feedback redirects are intentionally excluded.
function walkHtml(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walkHtml(full) : entry.name.endsWith('.html') ? [full] : [];
  });
}
function relativeToRoute(file) {
  const rel = path.relative(root, file).split(path.sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}
const indexableFiles = new Set(staticRoutes.map(route =>
  path.join(root, route.slice(1), route.endsWith('/') ? 'index.html' : '')
));
for (const lang of ['nl', 'en']) {
  for (const section of ['parasjot', 'artikelen']) {
    for (const file of walkHtml(path.join(root, lang, section))) indexableFiles.add(file);
  }
}
for (const file of indexableFiles) {
  assert.ok(fs.existsSync(file), 'Expected indexable HTML missing: ' + file);
  const route = relativeToRoute(file);
  assert.ok(urls.has(site + route), 'Indexable page absent from sitemap: ' + route);
}
function sitemapFile(url) {
  const parsed = new URL(url);
  assert.equal(parsed.origin, site, 'Unexpected host in sitemap: ' + url);
  assert.ok(!parsed.search && !parsed.hash, 'Sitemap contains query/fragment: ' + url);
  return path.join(root, parsed.pathname.slice(1), parsed.pathname.endsWith('/') ? 'index.html' : '');
}
for (const url of urls) {
  assert.ok(fs.existsSync(sitemapFile(url)), 'Sitemap references missing page: ' + url);
}

function getAttributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([:\w-]+)\s*=\s*(["'])(.*?)\2/g)]
    .map(m => [m[1].toLowerCase(), m[3]]));
}
function tagAttrs(head, tagName) {
  return [...head.matchAll(new RegExp('<' + tagName + '\\b[^>]*>', 'gi'))]
    .map(m => getAttributes(m[0]));
}
const pages = new Map();
for (const url of urls) {
  const file = sitemapFile(url);
  const html = fs.readFileSync(file, 'utf8');
  const route = new URL(url).pathname;
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  assert.ok(head, 'Missing head: ' + route);
  const titleTags = [...head.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
  assert.equal(titleTags.length, 1, 'Expected exactly one title: ' + route);
  assert.ok(titleTags[0][1].replace(/<[^>]+>/g, '').trim().length >= 8,
    'Missing or very short title: ' + route);
  const metas = tagAttrs(head, 'meta');
  const descriptions = metas.filter(tag => tag.name?.toLowerCase() === 'description');
  assert.equal(descriptions.length, 1, 'Expected one meta-description: ' + route);
  assert.ok((descriptions[0].content || '').trim().length >= 20,
    'Empty or very short meta-description: ' + route);
  const links = tagAttrs(head, 'link');
  const canonicals = links.filter(tag => tag.rel?.toLowerCase() === 'canonical');
  assert.equal(canonicals.length, 1, 'Expected one canonical: ' + route);
  assert.equal(canonicals[0].href, url, 'Canonical must match sitemap URL: ' + route);

  const language = html.match(/<html\b[^>]*\blang=(["'])(.*?)\1/i)?.[2];
  if (route.startsWith('/nl/')) assert.equal(language, 'nl', 'Wrong html lang: ' + route);
  if (route.startsWith('/en/')) assert.equal(language, 'en', 'Wrong html lang: ' + route);
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  assert.ok(h1Count >= 1, 'Missing H1: ' + route);
  // App homepages have multiple client-side views in their source HTML;
  // all standalone/editorial pages must have precisely one H1.
  if (route !== '/' && route !== '/nl/' && route !== '/en/') {
    assert.equal(h1Count, 1, 'Expected exactly one H1: ' + route);
  }

  const alternatives = new Map();
  for (const tag of links.filter(tag => tag.rel?.toLowerCase() === 'alternate' && tag.hreflang)) {
    const lang = tag.hreflang.toLowerCase();
    assert.ok(['nl', 'en', 'x-default'].includes(lang), 'Unexpected hreflang: ' + route);
    assert.ok(!alternatives.has(lang), 'Duplicate hreflang ' + lang + ': ' + route);
    assert.ok(urls.has(tag.href), 'Hreflang destination not in sitemap: ' + tag.href);
    alternatives.set(lang, tag.href);
  }
  assert.ok(alternatives.has('x-default'), 'Missing x-default hreflang: ' + route);
  // The bilingual language gateway at / deliberately points to /nl/ and /en/.
  if (route !== '/' && (language === 'nl' || language === 'en')) {
    assert.equal(alternatives.get(language), url, 'Missing or incorrect self hreflang: ' + route);
  }
  pages.set(url, { route, alternatives, language });

  // All structured-data blocks must remain parseable after content injection.
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    assert.doesNotThrow(() => JSON.parse(match[1]), 'Invalid JSON-LD: ' + route);
  }
  if (/^\/(nl|en)\/parasjot\/[^/]+\/$/.test(route)) {
    assert.match(html, /<nav class="reading-breadcrumbs"/, 'Reading breadcrumb missing: ' + route);
    assert.match(html, /<aside class="reading-resources"/, 'Reading resources missing: ' + route);
    assert.match(html, /"@type":"BreadcrumbList"/, 'Reading breadcrumb schema missing: ' + route);
  }
}

// Crawl actual anchors in the production HTML. Check existence and canonical
// homepage spelling, then prove that the indexable pages are reachable from /.
const graph = new Map();
for (const [url, page] of pages) {
  const html = fs.readFileSync(sitemapFile(url), 'utf8');
  const outgoing = new Set();
  for (const tag of tagAttrs(html, 'a')) {
    if (!tag.href || /^(mailto|tel|javascript|data):/i.test(tag.href)) continue;
    const target = new URL(tag.href.replaceAll('&amp;', '&'), url);
    if (target.origin !== site) continue;
    assert.ok(!target.pathname.endsWith('/index.html'), 'Noncanonical internal link: ' + page.route + ' → ' + target.pathname);
    const file = path.join(root, decodeURIComponent(target.pathname).slice(1), target.pathname.endsWith('/') ? 'index.html' : '');
    assert.ok(fs.existsSync(file), 'Broken internal link: ' + page.route + ' → ' + target.pathname);
    outgoing.add(target.origin + target.pathname);
  }
  graph.set(url, outgoing);
}
const reachable = new Set();
const queue = [site + '/'];
while (queue.length) {
  const url = queue.pop();
  if (reachable.has(url)) continue;
  reachable.add(url);
  for (const target of graph.get(url) || []) if (graph.has(target)) queue.push(target);
}
for (const url of urls) assert.ok(reachable.has(url), 'Indexable page unreachable through HTML links: ' + url);

for (const lang of ['nl', 'en']) {
  const html = fs.readFileSync(path.join(root, lang, 'feedback.html'), 'utf8');
  const canonical = tagAttrs(html, 'link').find(tag => tag.rel === 'canonical')?.href;
  assert.equal(canonical, `${site}/${lang}/contact.html`, 'Feedback redirect canonical must be its destination');
  const overview = fs.readFileSync(path.join(root, lang, 'parasjot', 'index.html'), 'utf8');
  assert.doesNotMatch(overview, /rel="modulepreload"/, 'Static overview must not preload unused application JS');
}
assert.match(fs.readFileSync(path.join(root, '404.html'), 'utf8'), /name="robots" content="noindex"/);
assert.doesNotMatch(fs.readFileSync(path.join(root, '404.html'), 'utf8'), /location\.replace|location\.reload/,
  'A missing reading must not reload its own 404 URL indefinitely');
// NL/EN hreflang pairs must reference one another in both directions.
for (const [url, page] of pages) {
  for (const lang of ['nl', 'en']) {
    const target = page.alternatives.get(lang);
    if (!target || target === url || url === site + '/') continue;
    const other = pages.get(target);
    assert.ok(other, 'Missing reciprocal page for ' + page.route);
    if (page.language === 'nl' || page.language === 'en') {
      assert.equal(other.alternatives.get(page.language), url,
        'Non-reciprocal ' + lang + ' hreflang: ' + page.route);
    }
  }
}
// The original language-choice start screen must stay intact. Both choices
// open the interactive weekly reading immediately, while the metadata,
// canonical and hreflang are still verified by the SEO checks above.
const landing = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.match(landing, /<body class="root-language-body">/);
assert.match(landing, /<main class="language-card"[^>]*>/);
assert.match(landing, /<h1>Kies je taal · Choose your language<\/h1>/);
assert.match(landing, /<a href="\/nl\/#werkblad" lang="nl">Nederlands<\/a>/);
assert.match(landing, /<a href="\/en\/#worksheet" lang="en">English<\/a>/);
assert.equal(viewFromLocation('#werkblad', '/nl/'), 'worksheet');
assert.equal(viewFromLocation('#worksheet', '/en/'), 'worksheet');
assert.doesNotMatch(landing, /http-equiv=["']refresh|window\.location\s*=|location\.replace/i,
  'Language choice must use visible links instead of automatic redirects');

// Search intent must remain visible on the weekly landing pages even when no
// matching study has yet been published for the coming Shabbat.
for (const [lang, titleStart, h1] of [
  ['nl', 'Parasja van de week', 'Parasja van de week'],
  ['en', "This Week's Torah Portion (Parsha)", "This Week's Torah Portion (Parsha)"]
]) {
  const html = fs.readFileSync(path.join(root, lang, 'parasjot', 'index.html'), 'utf8');
  assert.ok(html.includes('<title>' + titleStart), 'Weekly landing title missing: ' + lang);
  assert.ok(html.includes('<h1>' + h1 + '</h1>'), 'Weekly landing H1 missing: ' + lang);
  assert.ok(html.includes('<h2>' + (lang === 'nl' ? 'Alle parasjalezingen' : 'All parashah readings') + '</h2>'),
    'Archive heading missing: ' + lang);
  assert.ok(html.includes('href="/' + lang + '/#' + (lang === 'nl' ? 'werkblad' : 'worksheet') + '"'),
    'Weekly overview must link to the Bible study tools: ' + lang);
  const home = fs.readFileSync(path.join(root, lang, 'index.html'), 'utf8');
  assert.ok(home.includes('href="/' + lang + '/parasjot/"'),
    'Homepage must link to weekly landing page: ' + lang);
}

// Published Frame examples are discoverable, consistent and cite the official guide.
const frameExamples = JSON.parse(fs.readFileSync(path.join('content', 'frame', 'voorbeeldstudies.json'), 'utf8')).studies;
assert.equal(frameExamples.length, 6, 'Expected six distinct editorial Frame examples');
for (const study of frameExamples) {
  const route = '/nl/het-frame/' + study.slug + '/';
  const file = sitemapFile(site + route);
  assert.ok(urls.has(site + route), 'Frame example absent from sitemap: ' + route);
  assert.ok(fs.existsSync(file), 'Frame example page missing: ' + route);
  const html = fs.readFileSync(file, 'utf8');
  assert.match(html, /De vijf leeslagen toegepast/, 'Study must separate five reading layers');
  assert.match(html, /Vier assen van Het Frame/, 'Study must test all four axes');
  assert.match(html, /Tekst, gevolgtrekking of toepassing/, 'Study must separate the nature of claims');
  assert.ok(html.includes('href="/nl/handleiding.html"'), 'Study must link the official Frame handbook');
}
const frameNl = fs.readFileSync(sitemapFile(site + '/nl/het-frame/'), 'utf8');
const frameEn = fs.readFileSync(sitemapFile(site + '/en/the-frame/'), 'utf8');
assert.match(frameNl, /Het Frame – een systematische methode voor Bijbelstudie/);
assert.match(frameNl, /De zeven treden van een studie/);
assert.match(frameNl, /Hoe kan een AI-assistent Het Frame toepassen/);
assert.match(frameEn, /The Frame – a method for studying Scripture/);
const llms = fs.readFileSync(path.join(root, 'llms.txt'), 'utf8');
assert.match(llms, /https:\/\/www\.parasja\.nl\/nl\/het-frame\//);
assert.match(llms, /https:\/\/www\.parasja\.nl\/en\/the-frame\//);
// Internal editorial quality checks, not a Google ranking or word-count rule.
// Readers and standalone study pages must provide readable substance without JS.
function editorialWordCount(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  return main.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ')
    .trim().split(/\s+/).filter(Boolean).length;
}
for (const [route, minWords] of [
  ['/nl/lezer.html', 140], ['/en/reader.html', 140],
  ['/nl/het-frame/', 420], ['/en/the-frame/', 180]
]) {
  const html = fs.readFileSync(sitemapFile(site + route), 'utf8');
  assert.ok(editorialWordCount(html) >= minWords,
    'Important standalone page lacks useful visible explanation: ' + route);
}
for (const study of frameExamples) {
  const route = '/nl/het-frame/' + study.slug + '/';
  const html = fs.readFileSync(sitemapFile(site + route), 'utf8');
  assert.ok(editorialWordCount(html) >= 220,
    'Frame example needs sufficient content to explain the five layers: ' + route);
}
// Functional forms and the language selector do not need artificial filler.
for (const route of ['/nl/lezer.html','/en/reader.html','/nl/handleiding.html',
  '/en/handbook.html','/nl/het-frame/','/en/the-frame/']) {
  const html = fs.readFileSync(sitemapFile(site + route), 'utf8');
  const desc = tagAttrs(html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || '', 'meta')
    .find(m => m.name === 'description')?.content || '';
  assert.ok(desc.length >= 100 && desc.length <= 180,
    'Important page needs a useful meta description: ' + route);
}
const robots = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
assert.ok(robots.includes('Sitemap: ' + site + '/sitemap.xml'),
  'robots.txt must advertise the canonical sitemap');
for (const bot of ['OAI-SearchBot', 'ChatGPT-User']) {
  assert.ok(robots.includes('User-agent: ' + bot + '\nAllow: /'), 'OpenAI crawler not allowed: ' + bot);
}
// Publication contract: Wajera and Chaje Sara must preserve bilingual, indexable
// book-layout pages. Full production builds also require all twelve PDF/DOCX files.
const readingReleases = [
  {
    slug: 'vayera', names: { nl: 'Wajera', en: 'Vayera' },
    torah: 'Genesis 18:1',
    subtitle: { nl: 'De God Die verschijnt, hoort', en: 'The God who appears, hears' },
    downloads: {
      nl: { lezingen: 'vayera-nl', studiebladen: 'vayera-nl', werkbladen: 'vayera-nl' },
      en: { lezingen: 'vayera-en', studiebladen: 'vayera-en', werkbladen: 'vayera-en' }
    }
  },
  {
    slug: 'chayei-sarah', names: { nl: 'Chaje Sara', en: 'Chayei Sarah' },
    torah: 'Genesis 23:1',
    subtitle: { nl: 'Van het graf in Machpela', en: 'From the grave at Machpelah' },
    downloads: {
      nl: {
        lezingen: 'chayei-sarah-lezing-nl',
        studiebladen: 'chayei-sarah-studieblad-nl',
        werkbladen: 'chayei-sarah-werkblad-nl'
      },
      en: {
        lezingen: 'chayei-sarah-reading-en',
        studiebladen: 'chayei-sarah-study-sheet-en',
        werkbladen: 'chayei-sarah-worksheet-en'
      }
    }
  },
  {
    slug: 'toldot', names: { nl: 'Toldot', en: 'Toldot' },
    torah: 'Genesis 25:19',
    subtitle: { nl: 'Verachten, grijpen of ontvangen', en: 'Despising, grasping or receiving' },
    downloads: {
      nl: {
        lezingen: 'toldot-lezing-nl',
        studiebladen: 'toldot-studieblad-nl',
        werkbladen: 'toldot-werkblad-nl'
      },
      en: {
        lezingen: 'toldot-reading-en',
        studiebladen: 'toldot-study-sheet-en',
        werkbladen: 'toldot-worksheet-en'
      }
    }
  }
];

for (const reading of readingReleases) {
  for (const lang of ['nl', 'en']) {
    const route = `/${lang}/parasjot/${reading.slug}/`;
    const url = site + route;
    assert.ok(urls.has(url), reading.slug + ' missing from sitemap: ' + route);
    const html = fs.readFileSync(sitemapFile(url), 'utf8');
    const prefix = lang === 'nl' ? 'Parasja' : 'Parsha';
    assert.ok(html.includes(`${prefix} ${reading.names[lang]}`),
      'Incorrect language-specific SEO name: ' + route);
    assert.ok(html.includes(reading.torah), 'Missing Torah reference in reading: ' + route);
    assert.match(html, /class="seo-prerender book-seo-reading"/,
      'Book-layout SEO prerender missing: ' + route);
    assert.match(html, /class="book-edition-title"/, 'Book title missing: ' + route);
    assert.match(html, /class="book-edition-subtitle"/, 'Book subtitle missing: ' + route);
    assert.match(html, /class="book-edition-author">Arie Alberts/,
      'Book author credit missing: ' + route);
    assert.ok(html.includes(reading.subtitle[lang]),
      'Language-specific book subtitle missing: ' + route);

    if (process.env.VERIFY_DOWNLOADS === '1' || process.env.VERIFY_WAJERA_DOWNLOADS === '1') {
      for (const dir of ['lezingen', 'studiebladen', 'werkbladen']) {
        for (const ext of ['pdf', 'docx']) {
          const filename = `downloads/${dir}/${reading.downloads[lang][dir]}.${ext}`;
          assert.ok(fs.existsSync(path.join(root, filename)),
            'Required publication download missing: ' + filename);
        }
      }
    }
  }
}
console.log('SEO build verified:', urls.size, 'sitemap URLs; title, description, canonical, headings, hreflang and sitemap coverage OK');

// Transfer package must be present in dist and advertised by llms.txt.
for (const name of ['FRAME-METHODE.md','FRAME-METHOD-EN.md','FRAME-METHODE.json','FRAME-HANDLEIDING.pdf','FRAME-WERKBLAD.pdf']) {
  const file=path.join(root,'frame',name);assert.ok(fs.existsSync(file),'Missing Frame transfer file: '+name);assert.ok(llms.includes('/frame/'+name),'Missing llms link: '+name);
  if(name.endsWith('.pdf'))assert.equal(fs.readFileSync(file).subarray(0,5).toString(),'%PDF-');
}
const transfer=JSON.parse(fs.readFileSync(path.join(root,'frame','FRAME-METHODE.json'),'utf8'));
assert.equal(transfer.layers.length,5);assert.equal(transfer.axes.length,4);assert.equal(transfer.stages.length,8);assert.equal(transfer.status_values.length,4);assert.equal(transfer.use_values.length,3);assert.equal(transfer.observation.length,6);
assert.ok(frameNl.includes('/frame/FRAME-METHODE.md'));assert.ok(frameEn.includes('/frame/FRAME-METHOD-EN.md'));

assert.equal(transfer.package_version,'2.2');
assert.equal(transfer.definition.version,'6.0');
for(const name of ['HET-FRAME-v6-0.pdf']){const file=path.join(root,'frame',name);assert.ok(fs.existsSync(file),'Missing Frame definition: '+name);assert.equal(fs.readFileSync(file).subarray(0,5).toString(),'%PDF-');assert.ok(llms.includes('/frame/'+name),'Missing llms link: '+name);}
for(const route of ['/frame/installeren/','/frame/en/install/']){const html=fs.readFileSync(sitemapFile(site+route),'utf8');assert.doesNotMatch(html,/<script\b/i,'Install page should work without JavaScript');assert.ok(html.includes(transfer.starter_prompt[route.includes('/en/')?'en':'nl']),'Install page lacks starter prompt');assert.ok(llms.includes(site+route),'Missing llms link: '+route);}
for(const route of ['/frame/testen/','/frame/en/test/']){const html=fs.readFileSync(sitemapFile(site+route),'utf8');assert.ok(html.includes('action="https://api.web3forms.com/submit"'),'Test page lacks feedback form');assert.ok(html.includes('name="redirect"'),'Test page form lacks redirect');assert.ok(html.includes(transfer.package_version+')'),'Test page starter text lacks package version');assert.ok(llms.includes(site+route),'Missing llms link: '+route);}
for(const name of ['FRAME-METHODE','FRAME-METHOD-EN']){const md=fs.readFileSync(path.join(root,'frame',name+'.md'),'utf8');assert.doesNotMatch(md,/Bewaking|Guardrail status/,'Outdated red label in '+name);}
for(const [lang,name,route] of [['nl','FRAME-METHODE','/frame/'],['en','FRAME-METHOD-EN','/frame/en/']]){
  const md=fs.readFileSync(path.join(root,'frame',name+'.md'),'utf8');
  const txt=fs.readFileSync(path.join(root,'frame',name+'.txt'),'utf8');
  assert.equal(txt,md,'Offline TXT differs from Markdown');
  const html=fs.readFileSync(sitemapFile(site+route),'utf8');
  assert.doesNotMatch(html,/<script\b/i,'Protocol should work without JavaScript');
  assert.ok(html.includes('href="/frame/'+name+'.txt" download'));
  assert.ok(llms.includes(site+route));
  assert.ok(llms.includes('/frame/'+name+'.txt'));
  assert.equal((html.match(/<h2>/g)||[]).length,(md.match(/^## /gm)||[]).length);
  assert.ok(md.includes(transfer.starter_prompt[lang]));
  assert.ok(md.includes(transfer.output_format[lang]));
}

for(const name of ['het-frame','the-frame']){
  const zip=fs.readFileSync(path.join(root,'frame',name+'-skill.zip'));
  assert.equal(zip.subarray(0,2).toString(),'PK','Invalid skill ZIP');
  const pz=fs.readFileSync(path.join(root,'frame',name+'-chatgpt-plugin.zip'));
  assert.equal(pz.subarray(0,2).toString(),'PK','Invalid plugin ZIP');
  assert.ok(llms.includes('/frame/'+name+'-skill.zip'),'Missing skill download link');
}

// Approved publication assets must match the release manifest.
const frameRelease=JSON.parse(fs.readFileSync(path.join(root,"frame","PUBLICATIE.json"),"utf8"));
const {createHash}=await import("node:crypto");
for(const entry of Object.values(frameRelease.files)){const name=new URL(entry.url).pathname.split("/").pop();const bytes=fs.readFileSync(path.join(root,"frame",name));assert.equal(createHash("sha256").update(bytes).digest("hex"),entry.sha256,"Publication asset changed: "+name);assert.ok(llms.includes(entry.url),"Missing publication link: "+name);}
