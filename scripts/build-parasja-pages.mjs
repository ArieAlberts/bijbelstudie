// Post-build step: turn each parashah into a real page of the app.
//
// The site is a React app whose interactive layout (Bible reader + the "make your
// own reading and notes" worksheet) only exists on the app pages. Search engines,
// however, index per-parashah URLs. This script makes those URLs BE the app for that
// parashah: it reuses the exact hashed assets Vite just built, pre-renders the reading
// for crawlers, and deep-links the app to the right parashah via `window.__PARASJA__`.
// One whole — and every newly uploaded reading flows through automatically.
//
// Runs AFTER `vite build`, operating on dist/.

import fs from 'node:fs';
import path from 'node:path';
import { findScheduledStudy, toIsoDate } from '../src/utils/weekly-parasha.js';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const yaml = require('js-yaml');

const root = process.cwd();
const distDir = path.join(root, 'dist');
const sourceDir = path.join(root, 'content', 'parasjot');
const site = 'https://www.parasja.nl';

const esc = v => String(v ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const text = v => String(v ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

// Meta description for search results: whole sentences that fit `max`, never mid-word.
function metaDescription(source, max = 160) {
  const s = text(source);
  if (s.length <= max) return s;
  const ABBR = /\b(gen|ex|lev|num|deut|joz|richt|sam|kon|kron|ps|spr|pred|jes|jer|ez|dan|hos|mich|zach|mal|mat|matt|mt|mk|luk|lk|joh|hand|rom|kor|gal|ef|fil|kol|thess|tim|hebr|jak|petr|op|vgl|bv|o\.a|nl|vs|ca|e\.d)\.$/i;
  const sentences = [];
  for (const piece of s.split(/(?<=[.!?]["'’”)]*)\s+(?=["'‘“„(]?[A-ZÀ-ÝÄËÏÖÜ])/)) {
    if (sentences.length && ABBR.test(sentences[sentences.length - 1])) sentences[sentences.length - 1] += ' ' + piece;
    else sentences.push(piece);
  }
  let out = '';
  for (const sentence of sentences) {
    const next = out ? out + ' ' + sentence : sentence;
    if (next.length > max) break;
    out = next;
  }
  out = out.trim();
  if (out.length >= 50) return out;
  const cut = s.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–—-]+$/, '') + '…';
}

// <title> leads with the terms people search for: "Parasja Noach" in Dutch,
// "Parsha Noach (Torah portion)" in English.
function pageTitle(lang, parasha, title) {
  const label = lang === 'nl' ? 'Parasja' : 'Parsha';
  const name = lang === 'nl' ? `${label} ${parasha}` : `${label} ${parasha} (Torah portion)`;
  const head = String(title).toLowerCase().includes(String(parasha).toLowerCase())
    ? name
    : `${name}: ${title}`;
  return `${head} | Parasja.nl`;
}

// Add genuine reading context only when a published study has a short summary.
// A snippet is a preview, not a Google ranking factor or a fixed-length quota.
function richReadingDescription(description, lang, name, reference) {
  const base = metaDescription(description);
  if (base.length >= 115) return base;
  const context = lang === 'nl'
    ? `Lees parasja ${name}${reference ? ' (' + reference + ')' : ''}: de Thoralezing met uitleg en een werkblad om zelf de Bijbeltekst te onderzoeken.`
    : `Explore parsha ${name}${reference ? ' (' + reference + ')' : ''}, its Torah reading, explanatory study and worksheet for examining Scripture yourself.`;
  return metaDescription(base ? base + (/[.!?]$/.test(base) ? ' ' : '. ') + context : context);
}

const L = {
  nl: { ogLocale: 'nl_NL', ogAlt: 'en_US', skip: 'Naar de inhoud', parasjaLabel: 'Parasja',
        navHome: 'Zelf de parasja lezen',
        indexTitle: 'Parasja van de week', indexDesc: 'Een parasja is het wekelijkse leesgedeelte uit de Thora. Hier vind je de uitgewerkte lezingen in de volgorde van Genesis tot en met Deuteronomium.',
        indexHeadTitle: 'Parasja van de week – Thoralezing, Haftara en uitleg',
        indexMetaDesc: 'Ontdek de parasja van de week, met Thora, Haftara en waar beschikbaar de evangelielezing. Lees de uitleg en bestudeer de Schrift zelf met een werkblad.',
        thisWeek: 'Komende sjabbat', torahLabel: 'Thora',
        otherReadings: 'Alle parasjalezingen',
        currentMissing: 'Voor de komende sjabbat is hier nog geen uitgewerkte lezing gepubliceerd. Je kunt de andere parasjalezingen hieronder lezen of zelf de Thora onderzoeken met het werkblad.',
        studyLink: 'Zelf de Bijbeltekst lezen en onderzoeken',
        overviewIntro: 'Zoek je de parasja van de week, ook wel parasha deze week genoemd? De wekelijkse Thoralezing (parasja) volgt de leescyclus door de vijf boeken van Mozes. Bij veel lezingen vind je ook een Haftara uit de Profeten en een evangelielezing. Lees eerst de tekst zelf; de uitleg en het werkblad zijn hulpmiddelen om je waarnemingen te toetsen.',
        defaultDesc: 'Lees de parasja en onderzoek de Schrift.' },
  en: { ogLocale: 'en_US', ogAlt: 'nl_NL', skip: 'Skip to content', parasjaLabel: 'Parashah',
        navHome: 'Read the parashah yourself',
        indexTitle: "This Week's Torah Portion (Parsha)", indexDesc: 'A parashah is the weekly Torah portion. Find the published readings in the order of Genesis through Deuteronomy.',
        indexHeadTitle: "This Week's Torah Portion (Parsha) – Readings and Haftarah",
        indexMetaDesc: "Find this week's Torah portion (parsha), haftarah and any accompanying Gospel passage. Read the explanations and explore Scripture yourself with a worksheet.",
        thisWeek: 'Upcoming Shabbat', torahLabel: 'Torah',
        otherReadings: 'All parashah readings',
        currentMissing: 'A study for the coming Shabbat has not yet been published here. Explore other readings below, or study the Torah with the worksheet.',
        studyLink: 'Read and study the Bible text yourself',
        overviewIntro: 'Looking for this week’s Torah portion (parsha)? The weekly parashah follows the reading cycle through the five books of Moses. Many readings also include a haftarah from the Prophets and a Gospel passage. Read the passage first; the commentary and worksheet help you examine and test your observations.',
        defaultDesc: 'Read the parashah and study the Scriptures.' } };

const urlFor = (lang, slug) => (lang === 'nl' ? '/nl/parasjot/' : '/en/parasjot/') + slug + '/';

// Extract the exact hashed asset tags Vite emitted on the built homepage, so the
// parashah pages load the identical CSS/JS. Depth is rewritten because these pages
// live two folders deeper than /{lang}/index.html.
function assetsFromHome(lang, depthPrefix, preloadScripts = true) {
  const home = fs.readFileSync(path.join(distDir, lang, 'index.html'), 'utf8');
  const links = [...home.matchAll(/<link\b[^>]*href="\.\.\/assets\/[^"]*"[^>]*>/g)].map(m => m[0]);
  const scripts = [...home.matchAll(/<script\b[^>]*src="\.\.\/assets\/[^"]*"[^>]*>\s*<\/script>/g)].map(m => m[0]);
  const fix = tag => tag.replaceAll('../assets/', depthPrefix + 'assets/');
  return { links: links.filter(tag => preloadScripts || !/rel="modulepreload"/.test(tag)).map(fix).join(''), scripts: scripts.map(fix).join('') };
}

function headSeo({ lang, slug, d, title, desc, nlExists, enExists }) {
  const canonical = site + urlFor(lang, slug);
  const nlUrl = site + urlFor('nl', slug);
  const enUrl = site + urlFor('en', slug);
  const xDefault = nlExists ? nlUrl : enUrl;
  const alts = [];
  if (nlExists) alts.push(`<link rel="alternate" hreflang="nl" href="${nlUrl}">`);
  if (enExists) alts.push(`<link rel="alternate" hreflang="en" href="${enUrl}">`);
  alts.push(`<link rel="alternate" hreflang="x-default" href="${xDefault}">`);
  const jsonld = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Article',
    headline: String(title), description: desc, inLanguage: lang,
    image: site + '/assets/share-card.png',
    mainEntityOfPage: canonical,
    author: { '@type': 'Person', name: 'Arie Alberts' },
    publisher: { '@type': 'Organization', name: 'Parasja.nl', url: site + '/' },
    ...(d.published_at ? { datePublished: toIsoDate(d.published_at) } : {}),
    ...(d.last_reviewed_at ? { dateModified: toIsoDate(d.last_reviewed_at) } : {})
  }).replaceAll('<', '\\u003c');
  const breadcrumbs = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Parasja.nl', item: site + '/' + lang + '/' },
      { '@type': 'ListItem', position: 2, name: L[lang].otherReadings, item: site + '/' + lang + '/parasjot/' },
      { '@type': 'ListItem', position: 3, name: d.label?.[lang] || d.parasha || slug, item: canonical }
    ]
  }).replaceAll('<', '\\u003c');
  const t = L[lang];
  return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">`
    + `<title>${esc(pageTitle(lang, d.label?.[lang] || d.parasha || slug, title))}</title>`
    + `<meta name="description" content="${esc(desc)}">`
    + `<link rel="canonical" href="${canonical}">${alts.join('')}`
    + `<meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}">`
    + `<meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canonical}">`
    + `<meta property="og:image" content="${site}/assets/share-card.png">`
    + `<meta property="og:locale" content="${t.ogLocale}"><meta property="og:locale:alternate" content="${t.ogAlt}">`
    + `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}">`
    + `<meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${site}/assets/share-card.png">`
    + `<script type="application/ld+json">${jsonld}</script><script type="application/ld+json">${breadcrumbs}</script>`;
}

function readingNavigation({ lang, slug, d, nlExists, enExists, related = [] }) {
  const t = L[lang];
  const name = d.label?.[lang] || d.parasha || slug;
  const other = lang === 'nl' ? 'en' : 'nl';
  const translated = other === 'nl' ? nlExists : enExists;
  const breadcrumb = `<nav class="reading-breadcrumbs" aria-label="${lang === 'nl' ? 'Kruimelpad' : 'Breadcrumb'}"><ol>`
    + `<li><a href="/${lang}/">Parasja.nl</a></li><li><a href="/${lang}/parasjot/">${t.otherReadings}</a></li>`
    + `<li aria-current="page">${esc(name)}</li></ol></nav>`;
  const neighbors = related.map(e => `<li><a href="${urlFor(lang, e.slug)}">${t.parasjaLabel} ${esc(e.d.label?.[lang] || e.d.parasha || e.slug)}: ${esc(e.title)}</a></li>`).join('');
  const resources = `<aside class="reading-resources" aria-labelledby="reading-resources-title">`
    + `<h2 id="reading-resources-title">${lang === 'nl' ? 'Verder lezen en onderzoeken' : 'Continue reading and studying'}</h2><ul>`
    + `<li><a href="/${lang}/parasjot/">${t.otherReadings}</a></li><li><a href="/${lang}/${lang === 'nl' ? 'het-frame' : 'the-frame'}/">${lang === 'nl' ? 'Bijbelstudiemethode Het Frame' : 'The Frame Bible study method'}</a></li>${neighbors}`
    + `<li><a href="/${lang}/${lang === 'nl' ? 'handleiding' : 'handbook'}.html">${lang === 'nl' ? 'Handleiding voor zelf Bijbelstudie doen' : 'Handbook for studying the Bible yourself'}</a></li>`
    + (translated ? `<li><a href="${urlFor(other, slug)}" hreflang="${other}" lang="${other}">${other === 'en' ? 'Read this study in English' : 'Lees deze lezing in het Nederlands'}</a></li>` : '')
    + '</ul></aside>';
  return { breadcrumb, resources };
}

// The parashah page: the app shell, deep-linked to this reading, with the reading
// pre-rendered inside the worksheet mount as crawlable fallback (React replaces it on mount).
function renderParashaPage({ lang, slug, d, title, summary, desc, body, nlExists, enExists, related }) {
  const t = L[lang];
  const { links, scripts } = assetsFromHome(lang, '../../../');
  const { breadcrumb, resources } = readingNavigation({ lang, slug, d, nlExists, enExists, related });
  const torahRef = d.passages?.find(p => p.role === 'parasha')?.ref?.[lang];
  const isBookReading = d.reading_layout === 'book' || slug === 'vayera';
  const bookSubtitle = lang === 'nl' ? d.subtitle_nl : d.subtitle_en;
  const bookRefs = (d.passages || []).map(p => p.ref?.[lang]).filter(Boolean).join(' · ');
  const seoArticle = isBookReading
    ? `<article class="seo-prerender book-seo-reading"><header class="book-edition-header">`
      + `<h1 class="book-edition-title">${esc(title)}</h1>`
      + `<p class="book-edition-subtitle">${esc(bookSubtitle || '')}</p>`
      + `<p class="book-edition-passages">${esc(bookRefs)}</p>`
      + `<p class="book-edition-author">Arie Alberts</p></header><div class="book-seo-body">${body}</div></article>`
    : `<article class="seo-prerender"><header><p>${t.parasjaLabel} ${esc(d.label?.[lang] || d.parasha || slug)}${torahRef ? ` · ${t.torahLabel}: ${esc(torahRef)}` : ''}</p>`
      + `<h1>${esc(title)}</h1><p>${esc(summary)}</p></header>${body}</article>`;
  const config = `<script>window.__PARASJA__={study:${JSON.stringify(slug)},view:"worksheet"};</script>`;
  return `<!doctype html><html lang="${lang}"><head>${headSeo({ lang, slug, d, title, desc, nlExists, enExists })}`
    + links + config + `</head><body>`
    + `<a class="skip-link" href="#main">${t.skip}</a>`
    + `<main id="main" tabindex="-1"><div id="dc-root"><div><div class="u-57ce87aa9f">`
    + `<div id="react-navbar-root"></div>${breadcrumb}<div id="react-intro-root"></div>`
    + `<div class="view-panel worksheet-view" id="werkblad">`
    + `<div id="react-worksheet-hero-root">${seoArticle}</div>`
    + `<div id="react-bible-reader-root"></div>`
    + `</div>${resources}</div></div></div></main>${scripts}</body></html>`;
}

// Torah order for the overview + sitemap.
const BOOKS = ['Gen', 'Exod', 'Lev', 'Num', 'Deut'];
function torahKey(d) {
  const m = String(d.passages?.[0]?.osis || '').match(/^(\w+)\.(\d+)\.(\d+)/);
  if (!m) return [99, 0, 0];
  const b = BOOKS.indexOf(m[1]);
  return [b < 0 ? 98 : b, Number(m[2]), Number(m[3])];
}
const torahSort = entries => [...entries].sort((a, b) => {
  const x = torahKey(a.d), y = torahKey(b.d);
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2] || a.slug.localeCompare(b.slug);
});

const OVERVIEW_STYLE = '<style>body{font:1.12rem/1.7 system-ui,sans-serif;max-width:760px;margin:auto;padding:2rem 1.2rem;color:#202a34}nav{margin-bottom:2rem}a{color:#22547a}h1{line-height:1.25}ul.readings{list-style:none;padding:0}ul.readings li{margin:0 0 1.2rem}ul.readings small{display:block;color:#5a6672}.this-week{border-left:4px solid #8a4a1f;background:#f6efe6;padding:.8rem 1.1rem;margin:0 0 2rem}.this-week h2{font-size:1rem;margin:0 0 .3rem;text-transform:uppercase;letter-spacing:.04em;color:#8a4a1f}.this-week p{margin:0;font-size:1.2rem}.this-week small{display:block;color:#5a6672;font-size:.95rem}</style>';

// Match the actual Shabbat date stored in the reading's frontmatter.
// If the next Shabbat has no published reading, show no "this week" box.
function currentReading(entries, now = new Date()) {
  return findScheduledStudy(entries, now, entry => entry.d);
}

function renderOverview(lang, entries) {
  const t = L[lang];
  const cur = currentReading(entries);
  // The landing page always targets the same query; the dated weekly card only
  // appears if the coming Shabbat has an explicitly scheduled published reading.
  const overviewTitle = t.indexHeadTitle;
  const overviewDescription = t.indexMetaDesc;
  const shabbatDate = cur ? toIsoDate(cur.d.shabbat_date) : null;
  const dateLabel = shabbatDate ? new Intl.DateTimeFormat(lang === 'nl' ? 'nl-NL' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  }).format(new Date(shabbatDate + 'T12:00:00Z')) : '';
  const passageLabels = lang === 'nl'
    ? { parasha: 'Thora', haftara: 'Haftara', gospel: 'Evangelie' }
    : { parasha: 'Torah', haftara: 'Haftarah', gospel: 'Gospel' };
  const passageList = cur ? (cur.d.passages || []).map(p => {
    const ref = p.ref?.[lang];
    return ref && passageLabels[p.role] ? `<li>${passageLabels[p.role]}: ${esc(ref)}</li>` : '';
  }).filter(Boolean).join('') : '';
  const thisWeek = cur
    ? `<section class="this-week"><h2>${t.thisWeek}: ${esc(dateLabel)}</h2><p><a href="${urlFor(lang, cur.slug)}">${esc(cur.d.label?.[lang] || cur.d.parasha || cur.slug)} – ${esc(cur.title)}</a></p>${passageList ? `<ul>${passageList}</ul>` : ''}</section>`
    : `<section class="this-week"><h2>${t.thisWeek}</h2><p>${esc(t.currentMissing)}</p></section>`;
  const canonical = site + '/' + lang + '/parasjot/';
  const { links } = assetsFromHome(lang, '../../', false);
  const ordered = torahSort(entries);
  const list = ordered.map(e => {
    const ref = e.d.passages?.[0]?.ref?.[lang];
    return `<li><a href="${urlFor(lang, e.slug)}">${t.parasjaLabel} ${esc(e.d.label?.[lang] || e.d.parasha || e.slug)}: ${esc(e.title)}</a><small>${ref ? esc(ref) : ''}</small></li>`;
  }).join('');
  const collection = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: overviewTitle,
    url: canonical, inLanguage: lang, description: overviewDescription,
    mainEntity: { '@type': 'ItemList', itemListElement: ordered.map((e, i) => ({
      '@type': 'ListItem', position: i + 1, url: site + urlFor(lang, e.slug),
      name: `${e.d.label?.[lang] || e.d.parasha || e.slug}: ${e.title}`
    })) }
  }).replaceAll('<', '\\u003c');
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">`
    + `<title>${esc(overviewTitle)} | Parasja.nl</title><meta name="description" content="${esc(overviewDescription)}">`
    + `<link rel="canonical" href="${canonical}">`
    + `<link rel="alternate" hreflang="nl" href="${site}/nl/parasjot/"><link rel="alternate" hreflang="en" href="${site}/en/parasjot/"><link rel="alternate" hreflang="x-default" href="${site}/nl/parasjot/">`
    + `<meta property="og:type" content="website"><meta property="og:title" content="${esc(overviewTitle)}"><meta property="og:description" content="${esc(overviewDescription)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${site}/assets/share-card.png">`
    + `<script type="application/ld+json">${collection}</script>` + links + OVERVIEW_STYLE + `</head><body>`
    + `<a href="#main">${t.skip}</a><nav aria-label="${lang === 'nl' ? 'Hoofdnavigatie' : 'Main navigation'}"><a href="/${lang}/">${t.navHome}</a> · <a href="/${lang}/${lang === 'nl' ? 'handleiding' : 'handbook'}.html">${lang === 'nl' ? 'Handleiding' : 'Handbook'}</a> · <a href="/${lang}/artikelen/">${lang === 'nl' ? 'Artikelen' : 'Articles'}</a> · <a href="/${lang === 'nl' ? 'en' : 'nl'}/parasjot/" lang="${lang === 'nl' ? 'en' : 'nl'}">${lang === 'nl' ? 'English' : 'Nederlands'}</a></nav>`
    + `<main id="main" tabindex="-1"><h1>${t.indexTitle}</h1><p>${esc(t.overviewIntro)}</p>${thisWeek}`
    + `<p><a href="/${lang}/#${lang === 'nl' ? 'werkblad' : 'worksheet'}">${esc(t.studyLink)}</a> · <a href="/${lang}/${lang === 'nl' ? 'lezer' : 'reader'}.html">${lang === 'nl' ? 'Open de losse Bijbellezer' : 'Open the standalone Bible reader'}</a></p>`
    + `<h2>${t.otherReadings}</h2><p>${esc(t.indexDesc)}</p><ul class="readings">${list}</ul></main>`
    + `<footer><p><a href="/${lang}/">${t.navHome}</a></p></footer></body></html>`;
}

// --- Walk the content and write the pages ---------------------------------

const published = { nl: [], en: [] };
const items = [];
const add = (url, priority = '0.5', lastmod = null) => items.push({ url, priority, lastmod });
// Every important static page must be discoverable, not just the dynamic readings.
// Confirmation pages, feedback redirects and admin pages intentionally stay out.
const staticPages = [
  '/', '/nl/', '/en/',
  '/nl/lezer.html', '/en/reader.html',
  '/nl/handleiding.html', '/en/handbook.html',
  '/nl/contact.html', '/en/contact.html',
  '/nl/privacy.html', '/en/privacy.html',
  '/nl/artikelen/', '/nl/parasjot/', '/en/parasjot/',
  '/nl/het-frame/', '/en/the-frame/', '/frame/', '/frame/en/',
  '/frame/installeren/', '/frame/en/install/',
  '/frame/testen/', '/frame/en/test/'
];
staticPages.forEach(url => add(url, url === '/nl/' ? '1.0' : '0.6'));

for (const name of fs.readdirSync(sourceDir).filter(x => x.endsWith('.md'))) {
  const raw = fs.readFileSync(path.join(sourceDir, name), 'utf8').replace(/^﻿/, '');
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
  if (!match) continue;
  const d = yaml.load(match[1]) || {};
  if (d.status && d.status !== 'published') continue;

  const slug = String(d.id || path.basename(name, '.md')).toLowerCase();
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Ongeldige parasja slug: ' + slug);

  const bodyNl = (d.body_nl || '').trim();
  const bodyEn = (d.body_en || '').trim();
  const nlExists = !!bodyNl;
  const enExists = !!bodyEn;
  const lastmod = d.last_reviewed_at ? toIsoDate(d.last_reviewed_at) : (d.published_at ? toIsoDate(d.published_at) : null);

  for (const [lang, bodyExists, body] of [['nl', nlExists, bodyNl], ['en', enExists, bodyEn]]) {
    if (!bodyExists) continue; // strict: no language fallback
    const title = (lang === 'nl' ? (d.title_nl || d.label?.nl) : (d.title_en || d.label?.en)) || d.parasha || slug;
    const summary = text((lang === 'nl' ? d.summary_nl : d.summary_en) || L[lang].defaultDesc);
    const descriptionSource = (lang === 'nl' ? (d.meta_description_nl || d.summary_nl) : (d.meta_description_en || d.summary_en)) || body || L[lang].defaultDesc;
    const parashaName = d.label?.[lang] || d.parasha || slug;
    const parashaRef = d.passages?.find(p => p.role === 'parasha')?.ref?.[lang] || '';
    const desc = richReadingDescription(descriptionSource, lang, parashaName, parashaRef);
    add(urlFor(lang, slug), '0.8', lastmod);
    published[lang].push({ slug, d, title, summary, desc, body, nlExists, enExists });
  }
}

// Overview pages
for (const lang of ['nl', 'en']) {
  const ordered = torahSort(published[lang]);
  for (const [i, entry] of ordered.entries()) {
    const related = [ordered[i - 1], ordered[i + 1]].filter(Boolean);
    const dir = path.join(distDir, lang, 'parasjot', entry.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), renderParashaPage({ ...entry, lang, related }));
  }
  const dir = path.join(distDir, lang, 'parasjot');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), renderOverview(lang, published[lang]));
}

// Article pages (built earlier into dist) for the sitemap.
for (const lang of ['nl', 'en']) {
  const articleRoot = path.join(distDir, lang, 'artikelen');
  if (!fs.existsSync(articleRoot)) continue;
  const walk = dir => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name === 'index.html') add('/' + path.relative(distDir, dir).split(path.sep).join('/') + '/', '0.6');
    }
  };
  walk(articleRoot);
}

// The Frame is an independent, indexable method with editorial sample studies.
// Read the same data file used by scripts/build-frame-pages.mjs.
const frameSamples = JSON.parse(fs.readFileSync(path.join(root, 'content', 'frame', 'voorbeeldstudies.json'), 'utf8')).studies;
for (const study of frameSamples) {
  if (!/^[a-z0-9-]+$/.test(study.slug)) throw new Error('Ongeldige Frame-slug: ' + study.slug);
  add('/nl/het-frame/' + study.slug + '/', '0.7');
}
const unique = [...new Map(items.map(x => [x.url, x])).values()];
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + unique.map(x => `  <url><loc>${site + x.url}</loc>${x.lastmod ? `<lastmod>${x.lastmod}</lastmod>` : ''}<priority>${x.priority}</priority></url>`).join('\n')
  + '\n</urlset>\n';
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml);
fs.writeFileSync(path.join(distDir, 'robots.txt'), 'User-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: Claude-SearchBot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: https://www.parasja.nl/sitemap.xml\n');

const llmsSection = (heading, lang) => `## ${heading}\n\n` + torahSort(published[lang]).map(e => {
  const ref = e.d.passages?.[0]?.ref?.[lang];
  return `- [${text(e.title)} – ${text(e.d.label?.[lang] || e.d.parasha || e.slug)}](${site + urlFor(lang, e.slug)})${ref ? ' (' + ref + ')' : ''}: ${e.desc}`;
}).join('\n') + '\n';
const llms = `# Parasja.nl – Zelf de parasja lezen / Read the parashah yourself

> Bilingual (Dutch/English) study site for the weekly Torah portion (parashah) by Arie Alberts. Each reading explains the parashah with Scripture references (Statenvertaling / KJV), Hebrew background and connections to the rest of the Bible, following the Frame Method.

Dutch pages live under /nl/, English pages under /en/. Each parashah page is the app itself (Bible reader plus a worksheet for your own reading and notes); the full list of URLs is in ${site}/sitemap.xml.

- [Het Frame: methode voor Bijbelstudie (NL)](${site}/nl/het-frame/)
- [The Frame: Bible study method (EN)](${site}/en/the-frame/)
- [Handleiding Zelf de parasja lezen / Handbook Read the Parashah Yourself](${site}/nl/handleiding.html) (praktische leeswijzer, geen versie van de methode / practical reading guide, not a version of the method)
- [Volledig AI-protocol NL (HTML)](${site}/frame/)
- [Complete AI protocol EN (HTML)](${site}/frame/en/)
- [Het Frame installeren in je AI (NL)](${site}/frame/installeren/)
- [Install The Frame in your AI (EN)](${site}/frame/en/install/)
- [Test Het Frame mee (NL)](${site}/frame/testen/)
- [Help test The Frame (EN)](${site}/frame/en/test/)
> Alleen de publicatie van december 2026 (definitie v6.0) is geldig. Alle eerdere versies zijn vervallen. / Only the December 2026 publication (definition v6.0) is valid. All earlier versions are superseded.

- [Officiële publicatie / Official publication (PDF)](${site}/frame/HET-FRAME-v6-0.pdf)
- [Officiële publicatie / Official publication (DOCX)](${site}/frame/Het_Frame_publicatie.docx)
- [Originele skill / Original skill](${site}/frame/het-frame.skill)
- [Publicatieregister / Publication manifest](${site}/frame/PUBLICATIE.json)
- [Protocol NL (offline TXT)](${site}/frame/FRAME-METHODE.txt)
- [Protocol EN (offline TXT)](${site}/frame/FRAME-METHOD-EN.txt)
- [Frame overdrachtsprotocol NL (Markdown)](${site}/frame/FRAME-METHODE.md)
- [Frame transfer protocol EN (Markdown)](${site}/frame/FRAME-METHOD-EN.md)
- [Machine-readable protocol (JSON)](${site}/frame/FRAME-METHODE.json)
- [Agent Skill NL (ZIP)](${site}/frame/het-frame-skill.zip)
- [Agent Skill EN (ZIP)](${site}/frame/the-frame-skill.zip)
- [Independent AI execution test / Uitvoeringstest](${site}/frame/FRAME-TEST.md)
- [Overdrachtshandleiding (PDF)](${site}/frame/FRAME-HANDLEIDING.pdf)
- [Werkblad (PDF)](${site}/frame/FRAME-WERKBLAD.pdf)
- [GitHub fallback](https://github.com/ArieAlberts/bijbelstudie/tree/main/public/frame)
- [Bible study examples / Voorbeeldstudies](${site}/nl/het-frame/romeinen-6/)

- [Overzicht parasjalezingen (NL)](${site}/nl/parasjot/)
- [Overview of parashah readings (EN)](${site}/en/parasjot/)

` + frameSamples.map(s => `- [${text(s.title)}](${site}/nl/het-frame/${s.slug}/): ${text(s.topic)}.`).join('\n') + '\n\n' + llmsSection('Parasjalezingen (Nederlands)', 'nl') + '\n' + llmsSection('Parashah readings (English)', 'en');
fs.writeFileSync(path.join(distDir, 'llms.txt'), llms);

const nlCount = published.nl.length, enCount = published.en.length;
console.log(`Parasja app-pages: ${nlCount} NL + ${enCount} EN (+ overviews), sitemap.xml + robots.txt + llms.txt written to dist/.`);
