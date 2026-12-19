// Live HTTP diagnostics from a CI runner, not proof of actual crawler access or indexation.
import fs from 'node:fs/promises';
const host='https://www.parasja.nl';
const dir='public/frame/';
const raw='https://raw.githubusercontent.com/ArieAlberts/bijbelstudie/main/public/frame/';
const names=['FRAME-METHODE','FRAME-METHOD-EN'];
const source=Object.fromEntries(await Promise.all(names.map(async n=>[n,await fs.readFile(dir+n+'.md','utf8')])));
const protocol=JSON.parse(await fs.readFile(dir+'FRAME-METHODE.json','utf8'));
const routes=['/','/nl/handleiding.html','/nl/het-frame/','/frame/','/frame/en/','/llms.txt','/robots.txt','/sitemap.xml','/frame/FRAME-METHODE.md','/frame/FRAME-METHOD-EN.md','/frame/FRAME-METHODE.txt','/frame/FRAME-METHOD-EN.txt','/frame/FRAME-METHODE.json','/frame/FRAME-HANDLEIDING.pdf','/frame/FRAME-WERKBLAD.pdf','/frame/FRAME-TEST.md','/frame/het-frame-skill.zip','/frame/the-frame-skill.zip'];
const agents=['Frame-Publication-Check/1.1','OAI-SearchBot','ChatGPT-User','GPTBot','ClaudeBot','Claude-SearchBot','Googlebot'];
let passed=0,failed=0;
const normalize=s=>s.replace(/\r\n/g,'\n').trimEnd();
async function probe(url,ua,route){
  try{
    const r=await fetch(url,{headers:{'User-Agent':ua},signal:AbortSignal.timeout(15000)});
    const type=r.headers.get('content-type')||'',bytes=await r.arrayBuffer(),body=new TextDecoder().decode(bytes),issues=[];
    if(!r.ok||r.url!==url)issues.push('HTTP or final URL mismatch');
    if(!bytes.byteLength)issues.push('empty body');
    if(/noindex/i.test(r.headers.get('x-robots-tag')||''))issues.push('X-Robots-Tag noindex');
    if(route==='/frame/'||route==='/frame/en/'){
      const en=route.endsWith('/en/'),md=source[names[en?1:0]];
      if(!type.includes('text/html')||!body.includes(protocol.package_version)||/<script\b/i.test(body))issues.push('HTML format/version mismatch');
      if((body.match(/<h2>/g)||[]).length!==(md.match(/^## /gm)||[]).length)issues.push('HTML heading count mismatch');
      if(!body.includes('href="/frame/'+names[en?1:0]+'.txt"'))issues.push('missing TXT download');
    }
    const match=route.match(/(FRAME-METHODE|FRAME-METHOD-EN)\.(md|txt)$/);
    if(match){if(normalize(body)!==normalize(source[match[1]]))issues.push('protocol body differs from checked-out source');if(!/text\/(plain|markdown)/i.test(type))issues.push('unexpected text content type');}
    if(route.endsWith('.json')){try{if(JSON.stringify(JSON.parse(body))!==JSON.stringify(protocol))issues.push('JSON differs from source');}catch{issues.push('invalid JSON');}}
    if(route.endsWith('.zip')&&(new Uint8Array(bytes)[0]!==80||new Uint8Array(bytes)[1]!==75))issues.push('invalid ZIP');
    if(route.endsWith('.pdf')&&!body.startsWith('%PDF-'))issues.push('invalid PDF');
    if(route==='/llms.txt'||route==='/sitemap.xml')for(const p of ['/frame/','/frame/en/'])if(!body.includes(host+p))issues.push('missing '+p);
    if(route==='/robots.txt'&&!body.includes('User-agent: *\nAllow: /'))issues.push('general crawler rule changed');
    if(route==='/frame/FRAME-TEST.md'&&!body.includes('Frame'))issues.push('test content missing');
    console.log(JSON.stringify({ua,route,status:r.status,final:r.url,type,bytes:bytes.byteLength,xRobotsTag:r.headers.get('x-robots-tag'),issues}));
    if(issues.length){failed++;console.warn('::warning::Live check '+ua+' '+route+': '+issues.join('; '));}else passed++;
  }catch(e){failed++;console.warn('::warning::Live check '+ua+' '+route+': '+e.message);}
}
// Bounded concurrency: test two clients at a time; ordinary client sees all routes,
// simulated crawler user agents see the actual method and discovery endpoints.
for(const ua of agents){
  const selected=ua===agents[0]?routes:routes.filter(r=>['/frame/','/frame/en/','/robots.txt','/llms.txt','/frame/FRAME-METHODE.md','/frame/FRAME-METHODE.txt'].includes(r));
  for(let i=0;i<selected.length;i+=3)await Promise.all(selected.slice(i,i+3).map(route=>probe(host+route,ua,route)));
}
for(const name of names)await probe(raw+name+'.md',agents[0],name+'.md');
try{const r=await fetch('https://parasja.nl/frame/',{signal:AbortSignal.timeout(12000)});console.log('Apex redirect:',r.status,r.url);if(r.ok&&r.url===host+'/frame/')passed++;else failed++;}catch(e){failed++;console.warn('Apex check:',e.message);}
const summary='Live Frame checks: '+passed+' passed; '+failed+' failed. Simulated user agents are not actual crawlers. No indexation guarantee.';
console.log(summary);
if(process.env.GITHUB_STEP_SUMMARY)await fs.appendFile(process.env.GITHUB_STEP_SUMMARY,'## Frame live HTTP diagnostics\n\n'+summary+'\n');
if(failed)console.warn('::warning::'+summary);
// Diagnostic only: a CDN propagation delay must not undo a successful deployment.
