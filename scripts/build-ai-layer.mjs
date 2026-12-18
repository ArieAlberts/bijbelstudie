// Generate public AI reading copies from the published handbook, not private research.
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import {createHash} from 'node:crypto';
const site='https://www.parasja.nl';
const raw=fs.readFileSync('content/handleiding/handleiding.md','utf8').replace(/^\uFEFF/,'');
const match=raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
if(!match) throw new Error('Missing handbook frontmatter');
const data=yaml.load(match[1]);
const write=(name,value)=>{const p=path.join('dist','ai',name);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,value+'\n');};
const manifest={name:'Het Frame / The Frame',author:'Arie Alberts',status:'Derived from published handbook; not a new methodological version',sourceHash:createHash('sha256').update(raw).digest('hex'),languages:{}};
for(const [lang,source,filename] of [['nl','/nl/handleiding.html','werkschema'],['en','/en/handbook.html','worksheet']]){
 const body=data['body_'+lang];
 if(typeof body!=='string'||!body.includes('id="werkschema"'))throw new Error('Missing worksheet '+lang);
 const clean=s=>s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<h[1-6]\b[^>]*>/gi,'\n\n## ').replace(/<li\b[^>]*>/gi,'\n- ').replace(/<\/t[dh]>/gi,' | ').replace(/<\/(?:p|tr|h[1-6]|li|div)>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\n[ \t]+/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
 const start=body.indexOf('<h2 id="werkschema"');
 const end=body.indexOf('<p class="part-heading">',start);
 if(start<0||end<0)throw new Error('Cannot locate worksheet '+lang);
 const header=lang==='nl'?'# Het Frame — werkschema\n\nAfgeleid van de openbare handleiding. Bij verschil is de handleiding leidend.':'# The Frame — worksheet\n\nDerived from the public handbook. The handbook takes precedence.';
 write(lang+'/'+filename+'.md',header+'\n\nSource: '+site+source+'\n\n'+clean(body.slice(start,end)));
 write(lang+'/handbook.md',header+'\n\nSource: '+site+source+'\n\n'+clean(body));
 manifest.languages[lang]={source:site+source,worksheet:site+'/ai/'+lang+'/'+filename+'.md',handbook:site+'/ai/'+lang+'/handbook.md'};
}
write('manifest.json',JSON.stringify(manifest,null,2));
const llms='dist/llms.txt';
fs.appendFileSync(llms,'\n## AI-readable handbook copies\n\n'+Object.values(manifest.languages).map(x=>'- [Worksheet]('+x.worksheet+')\n- [Handbook]('+x.handbook+')').join('\n')+'\n- [Source manifest]('+site+'/ai/manifest.json)\n');
