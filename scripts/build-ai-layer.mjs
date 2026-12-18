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


const nl=data.body_nl;
const section=(id)=>{const a=nl.indexOf('<h2 id="'+id+'"');if(a<0)throw Error('Missing '+id);const b=nl.indexOf('<h2 ',a+1);return nl.slice(a,b<0?undefined:b);};
const rows=(s)=>Array.from(s.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi),m=>Array.from(m[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi),c=>c[1].replace(/<[^>]+>/g,'').trim())).filter(r=>r.length);
const steps=rows(section('hoofdstuk-16')).filter(r=>/^\d+$/.test(r[0])).map(r=>({number:Number(r[0]),instruction:r[1]}));
if(steps.length!==16||steps.some((s,i)=>s.number!==i+1))throw Error('Expected 16 ordered steps');
const english=[
'Record the passage, haftarah, place in the year and audience.',
'Read the text twice without commentary. Mark repetition, contrasts and questions.',
'Divide into natural sections and give each a descriptive title.',
'Record who, what, key words, purpose and consequence for each section.',
'Check translation, background and fair alternatives.',
'Do the same for the haftarah before seeking connections.',
'Identify two or three connecting threads and record what each leaves open.',
'Label text, interpretation, confession or application; how certain is it and what may it do?',
'Ask the four questions and connect every interpretation to a place in the text.',
'Name the distorted frame and the good, habitable alternative. Check for mirror-image reactions.',
'Seek connections with the whole of Scripture and Yeshua. Label those connections too.',
'Develop the call, first step, rhythm and communal formation.',
'Test receiving or grasping: does it point beyond itself, move with Scripture and let God speak?',
'Write the strongest objection and identify what may need correction.',
'Build one main movement: opening, text, core, application and a conclusion fitting the text.',
'Remove forced connections and mark what remains open.'
];
const stamps=rows(section('hoofdstuk-10'));
const stages=rows(section('hoofdstuk-11')).filter(r=>r.length===3&&(/^[1-7]$/.test(r[0])||r[0]==='Vooraf'));
if(stages.length!==8||stamps.length<10)throw Error('Missing method tables');
const schema={source:site+'/nl/handleiding.html',sourceHash:manifest.sourceHash,status:'Public handbook derivative; not a declaration of v5.7',axes:['Bron','Traject','Wil','Samenhang'],steps:steps.map((s,i)=>({...s,english:english[i]})),intermediateChecks:[{after:6,nl:'Waarnemingsronde: vier assen als open vraag, zwaartepunt aflezen, eerlijkheidstoets.',en:'Observation round: four axes as open questions, read the centre of gravity from the text, honesty test.'},{after:11,nl:'Vergelijk met andere lezers en noteer of het zwaartepunt veranderde.',en:'Compare other readings and record whether the centre of gravity changed.'}],certainty:stamps.slice(0,4),permittedUse:stamps.slice(4,7),examples:stamps.slice(7,10),stages,stageStatus:'Suggestief; de tekst bepaalt de betekenis. Vervulling in Yeshua is belijdenis.'};
write('frame-schema.json',JSON.stringify(schema,null,2));
for(const lang of ['nl','en']){
 const file=path.join('dist','ai',lang,lang==='nl'?'werkschema.md':'worksheet.md');
 const intro=lang==='nl'?'Dit is de volledige werkinstructie van Het Frame voor één studie, afgeleid van hoofdstuk 16 van de openbare handleiding.':'This is the complete 16-step study sequence translated from chapter 16 of the public Dutch handbook; it supplements the existing English summary.';
 const lines=steps.flatMap((s,i)=>[s.number+'. '+(lang==='nl'?s.instruction:english[i]),...schema.intermediateChecks.filter(c=>c.after===s.number).map(c=>'   - '+c[lang])]);
 fs.writeFileSync(file,intro+'\n\n'+lines.join('\n')+'\n\n'+fs.readFileSync(file,'utf8')+'\n\nMethod data: '+site+'/ai/frame-schema.json\n');
}
manifest.schema=site+'/ai/frame-schema.json';
write('manifest.json',JSON.stringify(manifest,null,2));
fs.appendFileSync(llms,'- [Structured method data]('+manifest.schema+')\n');
