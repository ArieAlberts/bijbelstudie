import fs from 'node:fs/promises';
import path from 'node:path';
import puppeteer from 'puppeteer';
import JSZip from 'jszip';
const dir=path.resolve('dist/frame');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function render(md,worksheet=false){return '<!doctype html><html lang="nl"><meta charset="utf-8"><style>@page{size:A4;margin:17mm 17mm 19mm}body{font:10.5pt/1.45 Arial,sans-serif;color:#252525}h1{font-size:23pt;color:#173b47;margin:0 0 12pt}h2{font-size:15pt;color:#173b47;margin:16pt 0 5pt;break-after:avoid;border-bottom:1px solid #b4c6c8;padding-bottom:3pt}p{margin:4pt 0;overflow-wrap:anywhere}.item{margin:4pt 0;break-inside:avoid}.lines{height:28pt;border-bottom:1px solid #b4c6c8}footer{font-size:9pt;color:#555}</style><body>'+md.split('\n').filter(Boolean).map(l=>l.startsWith('# ')?'<h1>'+esc(l.slice(2))+'</h1>':l.startsWith('## ')?'<h2>'+esc(l.slice(3))+'</h2>':l.startsWith('- ')?'<div class="item">'+esc(l.slice(2)).replace(/\*\*(.*?)\*\*/g,'<b>$1</b>')+(worksheet?'<div class="lines"></div>':'')+'</div>':'<p>'+esc(l)+'</p>').join('')+'<footer>Parasja.nl · https://www.parasja.nl/nl/handleiding.html</footer></body></html>'}

/* Generate public HTML and offline text directly from the canonical Markdown. */
const site='https://www.parasja.nl';
function webPage(md,lang){
  const en=lang==='en',route=en?'/frame/en/':'/frame/',name=en?'FRAME-METHOD-EN':'FRAME-METHODE';
  const title=en?'The Frame — universal AI protocol | Arie Alberts':'Het Frame — universeel AI-protocol | Arie Alberts';
  const desc=en?'Complete, standalone research and Bible study protocol by Arie Alberts. Read online or use the Markdown and text downloads in an AI assistant.':'Volledig zelfstandig onderzoeks- en Bijbelstudieprotocol van Arie Alberts. Lees de methode online of gebruik Markdown en tekst in een AI-assistent.';
  const lines=md.split('\n').filter(Boolean).map(l=>l.startsWith('# ')?'<h1>'+esc(l.slice(2))+'</h1>':l.startsWith('## ')?'<h2>'+esc(l.slice(3))+'</h2>': '<p>'+esc(l.startsWith('- ')?'• '+l.slice(2):l).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')+'</p>').join('\n');
  return '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+'</title><meta name="description" content="'+desc+'"><link rel="canonical" href="'+site+route+'"><link rel="alternate" hreflang="nl" href="'+site+'/frame/"><link rel="alternate" hreflang="en" href="'+site+'/frame/en/"><link rel="alternate" hreflang="x-default" href="'+site+'/frame/"><style>body{font:1.05rem/1.65 system-ui,sans-serif;max-width:76ch;padding:1.5rem;margin:auto;color:#203238;background:#fff}h1,h2{line-height:1.25}h2{margin-top:2rem}a{color:#176174}nav a{display:inline-block;margin:.3rem .8rem .3rem 0}p{overflow-wrap:anywhere} @media(prefers-color-scheme:dark){body{color:#e8eeee;background:#151e22}a{color:#94d9e8}}</style></head><body><main><nav aria-label="Downloads"><a href="/">Parasja.nl</a><a href="'+(en?'/frame/':'/frame/en/')+'">'+(en?'Nederlands':'English')+'</a><a href="'+(en?'/en/handbook.html':'/nl/handleiding.html')+'">'+(en?'Handbook':'Handleiding')+'</a><a href="/frame/'+name+'.md" download>Markdown</a><a href="/frame/'+name+'.txt" download>TXT</a><a href="/frame/FRAME-METHODE.json" download>JSON</a><a href="/frame/'+(en?'the-frame':'het-frame')+'-skill.zip" download>Agent Skill ZIP</a><a href="https://github.com/ArieAlberts/bijbelstudie/tree/main/public/frame">GitHub</a><a href="/frame/FRAME-TEST.md">'+(en?'AI execution test':'AI-uitvoeringstest')+'</a></nav>'+lines+'</main></body></html>';
}
for(const [lang,name,subdir] of [['nl','FRAME-METHODE',''],['en','FRAME-METHOD-EN','en']]){
  const md=await fs.readFile(path.join(dir,name+'.md'),'utf8');
  await fs.writeFile(path.join(dir,name+'.txt'),md);
  await fs.mkdir(path.join(dir,subdir),{recursive:true});
  await fs.writeFile(path.join(dir,subdir,'index.html'),webPage(md,lang));
}

// Portable Agent Skills: the checked-in SKILL.md must contain the complete protocol.
for(const [skill,source] of [['het-frame','FRAME-METHODE'],['the-frame','FRAME-METHOD-EN']]){
  const md=await fs.readFile(path.join(dir,source+'.md'),'utf8');
  const skillText=await fs.readFile(path.join(dir,'skills',skill,'SKILL.md'),'utf8');
  const marker=skillText.indexOf('\n---\n\n');
  if(marker<0||!skillText.startsWith('---\nname: '+skill+'\n')||!skillText.includes('\ndescription: ')||skillText.slice(marker+6)!==md)throw Error('Skill differs from canonical protocol: '+skill);
  const zip=new JSZip();
  zip.file(skill+'/SKILL.md',skillText);
  await fs.writeFile(path.join(dir,skill+'-skill.zip'),await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE'}));
}
const browser=await puppeteer.launch({headless:true,args:['--no-sandbox','--disable-setuid-sandbox','--disable-dev-shm-usage']});
try{const page=await browser.newPage();for(const [input,output,worksheet] of [['FRAME-METHODE.md','FRAME-HANDLEIDING.pdf',false],['FRAME-WERKBLAD.md','FRAME-WERKBLAD.pdf',true]]){await page.setContent(render(await fs.readFile(path.join(dir,input),'utf8'),worksheet));await page.pdf({path:path.join(dir,output),printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font:9px Arial;width:100%;text-align:center;color:#666">Het Frame · <span class="pageNumber"></span> / <span class="totalPages"></span></div>'});const pdf=await fs.readFile(path.join(dir,output));if(pdf.length<1000||pdf.subarray(0,5).toString()!=='%PDF-')throw Error('Invalid PDF: '+output);console.log(output,pdf.length,'bytes');}}finally{await browser.close();}
