// Content-quality diagnostics for search-facing pages. No keyword-density formula:
// a useful short utility page is not the same as a thin Bible-study article.
import fs from 'node:fs';
import path from 'node:path';

const dist=path.resolve('dist');
const sitemap=fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const published=[];
function textOf(html){
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ')
    .replace(/<[^>]+>/g,' ').replace(/&(?:\w+|#\d+);/g,' ')
    .replace(/\s+/g,' ').trim();
}
function countWords(value){return value ? value.split(/\s+/u).filter(Boolean).length : 0}
for(const url of urls){
  const u=new URL(url), route=u.pathname;
  const file=path.join(dist,route.slice(1),route.endsWith('/')?'index.html':'');
  if(!fs.existsSync(file))continue;
  const html=fs.readFileSync(file,'utf8');
  const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||'';
  const words=countWords(textOf(main));
  const tag=html.split(/<\/head>/i)[0].match(/<meta\b(?=[^>]*\bname=["']description["'])[^>]*>/i)?.[0]||'';
  const description=tag.match(/\bcontent=(["'])(.*?)\1/i)?.[2]||'';
  const group=route.match(/^\/(nl|en)\/parasjot\/[^/]+\/$/) ? 'weekly study'
   : route.match(/^\/nl\/artikelen\/.+\/[^/]+\/$/) ? 'article'
   : route.match(/^\/nl\/het-frame\/.+\/$/) ? 'Frame example'
   : route.match(/^\/(nl\/het-frame|en\/the-frame)\/$/) ? 'Frame method'
   : route.match(/^\/(nl|en)\/parasjot\/$/) ? 'weekly overview'
   : 'navigation/utility';
  published.push({route,group,words,descriptionLength:description.length});
}
const important=published.filter(p=>p.group!=='navigation/utility');
const potentiallyThin=important.filter(p=>p.words<180);
const shortDescriptions=important.filter(p=>p.descriptionLength<110);
console.log('SEO content audit:',published.length,'sitemap pages,',important.length,'study/content pages');
console.log('Pages with fewer than 180 visible words (manual review; not automatically low-quality):',
  potentiallyThin.length,JSON.stringify(potentiallyThin.slice(0,20)));
console.log('Content pages with descriptions shorter than 110 characters (manual review):',
  shortDescriptions.length,JSON.stringify(shortDescriptions.slice(0,20)));
const critical=published.filter(p=>p.group==='Frame method'&&p.words<170 ||
 p.group==='Frame example'&&p.words<185);
if(critical.length)throw Error('New Frame content is unexpectedly too sparse: '+JSON.stringify(critical));
