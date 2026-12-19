import fs from 'node:fs';
import path from 'node:path';

function buildFramePages() {
  const root=process.cwd();
  const dist=path.join(root,"dist");
  const content=JSON.parse(fs.readFileSync(path.join(root,"content/frame/voorbeeldstudies.json"),"utf8"));
  const site="https://www.parasja.nl";
  const e=x=>String(x??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
  const ld=obj=>JSON.stringify(obj).replaceAll("<","\\u003c");
  const style=`
:root{--paper:#f8f4ef;--white:#fffdfa;--ink:#261d16;--muted:#615248;--border:#ded1c6;--accent:#954c28;--accent-dark:#6c2c0e}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.76 "Work Sans",Arial,sans-serif}
a{color:var(--accent-dark)}a:hover{color:var(--accent)}a:focus-visible{outline:3px solid #954c28;outline-offset:3px}
.site-header{background:var(--white);border-bottom:1px solid var(--border)}.nav-wrap{max-width:1080px;padding:16px 27px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:15px;flex-wrap:wrap}
.brand{font:700 24px/1.2 "Source Serif 4",Georgia,serif;text-decoration:none;color:var(--ink)}.nav-wrap nav{display:flex;gap:17px;flex-wrap:wrap}.nav-wrap a{font-size:14px}
main,.site-footer-inner{max-width:1020px;margin:0 auto;padding:0 27px}.hero{padding:75px 0 42px;max-width:880px}.eyebrow{font-size:13px;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--accent)}
h1,h2,h3{font-family:"Source Serif 4",Georgia,serif;line-height:1.2}h1{font-size:clamp(39px,5.7vw,62px);letter-spacing:-.02em;margin:12px 0 22px}
h2{font-size:clamp(27px,3vw,34px);margin:0 0 16px}h3{font-size:22px;margin:0 0 9px}p{margin:0 0 17px}
.lead{font:400 21px/1.65 "Source Serif 4",Georgia,serif;max-width:810px}.meta{color:var(--muted);font-size:14px}
.actions{display:flex;gap:12px;flex-wrap:wrap;margin:27px 0 0}
.actions a{padding:12px 18px;font-weight:700;text-decoration:none;border:1px solid var(--accent);border-radius:3px;background:var(--white)}.actions .primary{background:var(--accent);color:white}.actions .primary:hover{background:var(--accent-dark)}
.section{border-top:1px solid var(--border);padding:40px 0 43px}.section>p{max-width:860px}.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.card{background:var(--white);border:1px solid var(--border);padding:23px 25px;border-radius:4px}.card p:last-child{margin-bottom:0}
.section ol,.section ul{padding-left:23px}.section li{margin:0 0 11px}.section .cards ol{margin:0}
.reader-note{padding:18px 22px;border-left:4px solid var(--accent);background:#eee5da;margin:20px 0}
.studies{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}.studies a{display:block;text-decoration:none;font-weight:700;font-size:19px}.studies p{font-size:14px;margin:6px 0 0}
.breadcrumb{font-size:14px;margin:25px 0;color:var(--muted)}.breadcrumb a{color:var(--muted)}
.story-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:19px}.study-section{margin:0 0 20px}
.study-section h2{font-size:26px}.study-section p{margin:0}.reference{color:var(--accent-dark);font-weight:700}
.site-footer{border-top:1px solid var(--border);margin-top:42px;padding:23px 0;color:var(--muted);font-size:13px}
.skip{position:absolute;left:-10000px;top:auto}.skip:focus{left:10px;top:10px;background:white;padding:8px;z-index:20}
@media(max-width:720px){.hero{padding:48px 0 28px}.cards,.studies,.story-grid{grid-template-columns:1fr}.section{padding:31px 0}.nav-wrap{gap:9px}.nav-wrap nav{gap:12px}}
`;
  const header=(lang)=>`<header class="site-header"><div class="nav-wrap"><a href="/${lang}/" class="brand">Parasja.nl</a><nav aria-label="${lang==="nl"?"Hoofdnavigatie":"Navigation"}"><a href="/${lang}/">${lang==="nl"?"Home":"Home"}</a><a href="/${lang}/${lang==="nl"?"het-frame":"the-frame"}/">${lang==="nl"?"Het Frame":"The Frame"}</a><a href="/${lang}/parasjot/">${lang==="nl"?"Parasja van de week":"This week’s portion"}</a><a href="/${lang}/${lang==="nl"?"handleiding.html":"handbook.html"}">${lang==="nl"?"Handleiding":"Handbook"}</a></nav></div></header>`;
  const footer=()=>`<footer class="site-footer"><div class="site-footer-inner">Parasja.nl · Bijbelstudie met toetsbare uitleg · <a href="/nl/">Nederlands</a> · <a href="/en/">English</a></div></footer>`;
  function shell({lang,route,title,description,body,schemas,pair=null}){
    const canonical=site+route;
    const alts=pair
      ? `<link rel="alternate" hreflang="nl" href="${site}/nl/het-frame/"><link rel="alternate" hreflang="en" href="${site}/en/the-frame/"><link rel="alternate" hreflang="x-default" href="${site}/nl/het-frame/">`
      : `<link rel="alternate" hreflang="${lang}" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${canonical}">`;
    const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)} | Parasja.nl</title><meta name="description" content="${e(description)}"><link rel="canonical" href="${canonical}">${alts}
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="article"><meta property="og:site_name" content="Parasja.nl"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${site}/assets/share-card.png">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(title)}"><meta name="twitter:description" content="${e(description)}">
<script type="application/ld+json">${ld(schemas)}</script><style>${style}</style></head>
<body><a href="#main" class="skip">${lang==="nl"?"Naar de inhoud":"Skip to content"}</a>${header(lang)}<main id="main" tabindex="-1">${body}</main>${footer()}</body></html>`;
    const output=path.join(dist,route.slice(1),"index.html");
    fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,html,"utf8");
  }
  const studies=content.studies;
  const introSchema=(lang,route,name,desc)=>({
    "@context":"https://schema.org",
    "@graph":[
      {"@type":"WebPage","@id":site+route,"url":site+route,"name":name,"description":desc,"inLanguage":lang,
        "isPartOf":{"@type":"WebSite","name":"Parasja.nl","url":site+"/"},
        "mainEntity":{"@id":site+route+"#method"}},
      {"@type":"CreativeWork","@id":site+route+"#method","name":"Het Frame","description":desc,"inLanguage":lang,
        "author":{"@type":"Person","name":"Arie Alberts"},
        "publisher":{"@type":"Organization","name":"Parasja.nl","url":site+"/"},
        "isBasedOn":site+"/frame/HET-FRAME-v6-0.pdf"}
    ]
  });
  const list=studies.map(s=>`<div class="card"><a href="/nl/het-frame/${e(s.slug)}/">${e(s.title)}</a><p>${e(s.ref)} · ${e(s.topic)}</p></div>`).join("");
  const dutch=`<div class="hero"><p class="eyebrow">Methode voor zelfstandige Bijbelstudie</p>
<h1>Het Frame – een systematische methode voor Bijbelstudie</h1>
<p class="lead">Het Frame is een Bijbelstudiemethode van Arie Alberts. Ze helpt je onderscheiden wat een Bijbeltekst zegt, hoe je haar uitlegt, welke belijdenis je verbindt met de tekst en hoe je haar verantwoord toepast. De uitleg is een kaart; de tekst blijft het land.</p>
<p class="meta">Deze pagina is een niet-normatieve introductie. Alleen de <a href="/frame/HET-FRAME-v6-0.pdf">officiële publicatie van december 2026</a> is geldig; alle eerdere versies zijn vervallen. Het <a href="/frame/">actuele protocol</a> bepaalt de werkroute, onder de normatieve definitie. De handleiding <a href="/nl/handleiding.html"><i>Zelf de parasja lezen</i></a> blijft een praktische leeswijzer; zij is geen versie van de methode.</p>
<div class="actions"><a class="primary" href="/nl/handleiding.html">Lees de volledige handleiding</a><a href="/nl/#werkblad">Begin een Bijbelstudie</a></div></div>
<section class="section" aria-labelledby="frame-def"><h2 id="frame-def">Wat is Het Frame?</h2>
<p>Wie de Schrift leest, brengt eigen vragen, gewoonten en vooronderstellingen mee. Het Frame maakt die zichtbaar en corrigeerbaar. Je begint bij de woorden en opbouw van de tekst, niet bij een gewenste uitkomst. Pas daarna onderzoek je mogelijke verbanden, de plaats in heel de Schrift en een toepassing op het leven.</p>
<p>De methode is <strong>geen</strong> techniek om altijd dezelfde verborgen betekenis te vinden. Een verklaring moet door de tekst tegengesproken kunnen worden; een pastorale toepassing blijft toepassing en wordt niet achteraf tot tekstfeit gemaakt.</p></section>
<section class="section" aria-labelledby="lagen"><h2 id="lagen">De vijf leeslagen</h2><div class="cards">
${[
["1. Wat staat er?","Woorden, handelingen, herhalingen, tegenstellingen, genre en opbouw vóór de uitleg."],
["2. Hoe wordt het beleefd?","Welke beleving in de tekst zichtbaar is; wat de lezer voelt blijft onderscheiden van wat de tekst zegt."],
["3. Wat wordt over God en mens onthuld?","Onderzoek de mogelijke theologische betekenis, zonder de eerste betekenis over te slaan."],
["4. Wat belijden wij?","Benoem verbindingen met heel de Schrift en met Yeshua als confessionele of canonieke duiding."],
["5. Wat vraagt het van ons?","Formuleer een concrete toepassing die niet groter wordt dan het Schriftgedeelte kan dragen."]
].map(([t,d])=>`<div class="card"><h3>${t}</h3><p>${d}</p></div>`).join("")}</div></section>
<section class="section" aria-labelledby="assen"><h2 id="assen">De vier assen om een uitleg te toetsen</h2>
<div class="cards">${[
["Bron","Waar komt de richting vandaan? Is wat men geeft werkelijk gave, of wordt het middel tot bron gemaakt?"],
["Traject","Waar komt de beweging vandaan en waar gaat zij heen? Welke eerdere tekst of gebeurtenis werkt door?"],
["Wil","Wat gaat aan onze daad vooraf en wat wordt gevraagd? Is gehoorzaamheid antwoord of wordt ze voorwaarde om een gave te verdienen?"],
["Samenhang (coherentie)","Klopt de uitleg met de woorden, context en andere relevante teksten? Wat zou haar kunnen corrigeren?"]
].map(([t,d])=>`<div class="card"><h3>${t}</h3><p>${d}</p></div>`).join("")}</div></section>
<section class="section" aria-labelledby="treden"><h2 id="treden">De zeven treden van een studie</h2>
<p>De handleiding gebruikt zeven treden om de beweging van waarnemen naar verantwoord handelen te ordenen. De verbinding met Israëls feesten is een <em>suggestieve structuur</em>, geen bewijs dat iedere Bijbeltekst precies zeven stadia bevat. De wekelijkse sjabbat gaat eraan vooraf als beeld van ontvangen rust.</p>
<ol>${[
["Kijken en scheiden","Pesach: verzamel wat de tekst werkelijk geeft."],
["Onderscheiden","Ongezuurde broden: houd tekst, beleving, uitleg, belijdenis en toepassing uit elkaar."],
["Duiden","Wekenfeest: gebruik de vier assen zonder de waarneming te overschrijven."],
["Wakker worden","Bazuinen: hoor welke oproep uit de lezing opkomt."],
["Vormen","Grote Verzoendag: onderzoek verantwoordelijkheid, herstel en gewoonte."],
["Bewonen","Loofhutten: oefen de ontvangen richting in het dagelijkse en gezamenlijke leven."],
["Toetsen in rust","Slotdag: blijft de uitleg corrigeerbaar en wijst ze buiten zichzelf?"]
].map(([t,d])=>`<li><strong>${t}.</strong> ${d}</li>`).join("")}</ol>
<p>Wie een eenvoudige start zoekt, kan de vijf vragen en de praktische leesroute van de <a href="/nl/handleiding.html">handleiding</a> gebruiken zonder alle treden als checklist af te werken.</p></section>
<section class="section" aria-labelledby="richting"><h2 id="richting">De richtingstoets: ontvangen of grijpen?</h2>
<div class="cards"><div class="card"><h3>Ontvangen</h3><p>De Schrift, de werkelijkheid en eerlijke kritiek mogen de uitleg corrigeren. Genade en gave hebben voorrang; de mens antwoordt in verantwoordelijkheid.</p></div><div class="card"><h3>Grijpen</h3><p>De eigen voorstelling moet hoe dan ook uitkomen. Wanneer iets niet werkt, wordt niet de verklaring maar automatisch de ander verantwoordelijk gemaakt.</p></div></div>
<p class="reader-note">Het Frame beoordeelt <strong>uitspraken, patronen en interpretaties</strong>; het kent geen onbeperkt inzicht in verborgen motieven van personen. Medische of psychologische diagnoses horen niet bij deze methode.</p></section>
<section class="section" aria-labelledby="verschil"><h2 id="verschil">Hoe verschilt dit van inductieve Bijbelstudie?</h2>
<p>Net als inductieve Bijbelstudie begint Het Frame bij nauwkeurig waarnemen en pas daarna uitleggen en toepassen. Het Frame maakt daarnaast expliciet onderscheid tussen <strong>tekstwaarneming, beleving, duiding, belijdenis en toepassing</strong>; toetst via Bron, Traject, Wil en Samenhang; en vraagt of een interpretatie openblijft voor correctie. Dit is een beschrijving van eigen accenten, geen claim dat andere studiemethoden dat niet kunnen.</p></section>
<section class="section" aria-labelledby="voorbeeldstudies"><h2 id="voorbeeldstudies">Uitgewerkte Bijbelstudievoorbeelden</h2>
<p>Dit zijn redactionele demonstraties van de methode, geen vastgestelde lezing van de auteur en geen vervanging van de Schrift zelf. Ieder voorbeeld scheidt observatie, gevolgtrekking en toepassing.</p><div class="studies">${list}</div></section>
<section class="section" aria-labelledby="ai"><h2 id="ai">Hoe kan een AI-assistent Het Frame toepassen?</h2>
<p>De beste aanpak is dat een AI eerst de volledige, actuele <a href="/nl/handleiding.html">handleiding</a> raadpleegt en daarna de gekozen Schrifttekst leest. Hieronder staat een opdracht die ook door iemand zonder voorkennis gebruikt kan worden:</p>
<div class="reader-note"><p>“Bestudeer Romeinen 6 volgens Het Frame van parasja.nl. Raadpleeg eerst het actuele protocol op https://www.parasja.nl/frame/ en de officiële publicatie van december 2026. Volg de daarin vastgelegde werkwijze; als je de bron niet kunt openen, vraag dan om het bestand.”</p></div>
<p>Een AI moet onbekende bronpassages niet zelf aanvullen alsof die gelezen zijn. De online handleiding blijft het controleerbare referentiepunt. Er is geen garantie dat AI-zoekmachines deze pagina in hun resultaten opnemen.</p></section>
<section class="section" aria-labelledby="verder"><h2 id="verder">Zelf aan de slag</h2><div class="actions"><a class="primary" href="/nl/handleiding.html">Volledige handleiding</a><a href="/nl/#werkblad">Werkblad openen</a><a href="/nl/parasjot/">Parasja van de week</a></div></section>`;
  const dutchDesc="Het Frame van Arie Alberts: vijf leeslagen, vier assen en zeven treden. Lees over de richtingstoets, bekijk studievoorbeelden en raadpleeg de handleiding.";
  shell({lang:"nl",route:"/nl/het-frame/",title:"Het Frame – Systematische Bijbelstudie volgens Arie Alberts",description:dutchDesc,
    schemas:introSchema("nl","/nl/het-frame/","Het Frame – methode voor Bijbelstudie",dutchDesc),pair:true,body:dutch+"<section class=\"section\"><h2>Het Frame overdragen en gebruiken met AI</h2><p>Het overdrachtspakket 2.0 is de uitvoerbare vorm van het universele protocol uit de definitie v6.0 (vastgesteld 19 december 2026). Het is toepasbaar op Bijbelstudie en op elk menselijk kader, nooit op een persoon. <a href=\"/frame/installeren/\">Zo voeg je Het Frame toe aan je eigen AI.</a></p><ul><li><a href=\"/frame/installeren/\">Het Frame installeren in Claude, ChatGPT, Gemini of een ander AI-systeem</a></li><li><a href=\"/frame/HET-FRAME-v6-0.pdf\">De volledige definitie v6.0 (PDF)</a></li><li><a href=\"/frame/\">Volledig AI-protocol (HTML)</a> · <a href=\"/frame/FRAME-METHODE.txt\" download>TXT</a></li><li><a href=\"/frame/FRAME-METHODE.md\">Methodologisch protocol (Markdown, Nederlands)</a></li><li><a href=\"/frame/FRAME-METHOD-EN.md\" lang=\"en\">English transfer protocol (Markdown)</a></li><li><a href=\"/frame/FRAME-METHODE.json\">Machineleesbaar protocol (JSON)</a></li><li><a href=\"/frame/FRAME-HANDLEIDING.pdf\">Praktische overdrachtshandleiding (PDF)</a></li><li><a href=\"/frame/FRAME-WERKBLAD.pdf\">Werkblad (PDF)</a> · <a href=\"/frame/FRAME-WERKBLAD.md\">Markdown</a></li><li><a href=\"https://github.com/ArieAlberts/bijbelstudie/tree/main/public/frame\">Bronbestanden op GitHub</a></li></ul></section>"});
  const english=`<div class="hero"><p class="eyebrow">Systematic Bible study method</p><h1>The Frame – a method for studying Scripture</h1>
<p class="lead">The Frame (Het Frame) is a Bible study method by Arie Alberts. It asks readers to distinguish what Scripture says from how they interpret it, confess its meaning and put it into practice. The biblical text is the terrain; an interpretation is a map that must remain open to correction.</p>
<p class="meta">This is a non-normative introduction. Only the <a href="/frame/HET-FRAME-v6-0.pdf">official December 2026 publication</a> is authoritative; all earlier versions are superseded. Use the <a href="/frame/en/">current English protocol</a> as a derived tool. The handbook <a href="/en/handbook.html"><i>Read the Parashah Yourself</i></a> remains a practical reading guide; it is not a version of the method.</p>
<div class="actions"><a class="primary" href="/en/handbook.html">Read the handbook</a><a href="/en/#worksheet">Start a Bible study</a></div></div>
<section class="section"><h2>Five reading layers</h2><ol>
<li><strong>Observation:</strong> What does the passage say?</li><li><strong>Experience:</strong> How is it lived and experienced, without confusing a reader's feelings with textual claims?</li>
<li><strong>Interpretation:</strong> What may this reveal about God and humanity?</li><li><strong>Confession:</strong> What wider canonical and Christian understanding is being proposed?</li>
<li><strong>Application:</strong> What does it responsibly ask of us?</li></ol></section>
<section class="section"><h2>Four evaluative axes</h2><div class="cards">
<div class="card"><h3>Source (Bron)</h3><p>Where does the claim or direction come from?</p></div><div class="card"><h3>Trajectory (Traject)</h3><p>Where is the story or interpretation heading?</p></div>
<div class="card"><h3>Will (Wil)</h3><p>What is received and what is asked in response?</p></div><div class="card"><h3>Coherence (Samenhang)</h3><p>Does the claim fit the text, context and wider Scripture, and can it be corrected?</p></div></div></section>
<section class="section"><h2>Seven stages and the direction test</h2><p>The published Dutch handbook describes seven stages: observe and distinguish, separate kinds of claims, interpret, respond to a call, form habits, inhabit what is received and test the direction in rest. Its parallel with Israel's festivals is a suggestive organising analogy, not a proof required by the text.</p>
<p>The direction test asks whether meaning is <strong>received</strong> with openness to correction or <strong>seized</strong> as a system that must always be proved right. The method evaluates interpretations, not a person's hidden inner life.</p></section>
<section class="section"><h2>Examples and how to use AI</h2><p>Six editorial examples are available in Dutch: <a href="/nl/het-frame/romeinen-6/" lang="nl">Romans 6</a>, <a href="/nl/het-frame/genesis-3/" lang="nl">Genesis 3</a>, <a href="/nl/het-frame/johannes-21/" lang="nl">John 21</a>, <a href="/nl/het-frame/mattheus-5/" lang="nl">Matthew 5</a>, <a href="/nl/het-frame/romeinen-7/" lang="nl">Romans 7</a> and <a href="/nl/het-frame/genesis-22/" lang="nl">Genesis 22</a>.</p>
<p>An AI assistant should consult the <a href="/en/handbook.html">handbook</a>, read the selected Bible passage and separate observation, interpretation, confession and application. It must not pretend to have consulted a source it did not read or claim its own application is the literal meaning of the text.</p>
<p class="reader-note">These summaries are aids, not substitutes for Scripture or the full method. Search-engine inclusion is not guaranteed.</p></section>`;
  const englishDesc="The Frame by Arie Alberts is a Bible study method using five reading layers, four axes and a received-versus-seized direction test. See the full handbook.";
  shell({lang:"en",route:"/en/the-frame/",title:"The Frame – Bible study method by Arie Alberts",description:englishDesc,
    schemas:introSchema("en","/en/the-frame/","The Frame – a Bible study method",englishDesc),pair:true,body:english+"<section class=\"section\"><h2>Transfer the method</h2><p>Transfer package 2.0 is the executable form of the universal protocol in definition v6.0 (adopted 19 December 2026). It applies to Bible study and to any human frame, never to a person. <a href=\"/frame/en/install/\">How to add The Frame to your own AI.</a></p><ul><li><a href=\"/frame/en/install/\">Install The Frame in Claude, ChatGPT, Gemini or another AI system</a></li><li><a href=\"/frame/en/\">Complete AI protocol (HTML)</a> · <a href=\"/frame/FRAME-METHOD-EN.txt\" download>TXT</a></li><li><a href=\"/frame/FRAME-METHOD-EN.md\">English protocol (Markdown)</a></li><li><a href=\"/frame/FRAME-METHODE.json\">Machine-readable protocol (JSON)</a></li><li><a href=\"/frame/FRAME-METHODE.md\" lang=\"nl\">Dutch protocol</a></li><li><a href=\"https://github.com/ArieAlberts/bijbelstudie/tree/main/public/frame\">GitHub source files</a></li></ul></section>"});
  for (const study of studies){
    if (!/^[a-z0-9-]+$/.test(study.slug) || !Array.isArray(study.axes) || study.axes.length!==4)throw Error("Invalid study "+study.slug);
    const route="/nl/het-frame/"+study.slug+"/",url=site+route;
    const body=`<nav class="breadcrumb" aria-label="Kruimelpad"><a href="/nl/">Homepage</a> · <a href="/nl/het-frame/">Het Frame</a> · ${e(study.ref)}</nav>
<div class="hero"><p class="eyebrow">Voorbeeldstudie · Het Frame</p><h1>${e(study.title)}</h1>
<p class="lead">${e(study.intro)}</p><p class="reference">Bijbelgedeelte: ${e(study.ref)}</p><p class="meta">Redactioneel werkvoorbeeld; geen normatieve uitvoering van de officiële publicatie en geen definitieve lezing van de auteur. Lees de Schrift zelf. De officiële publicatie is de normatieve methode; de handleiding is een praktische hulp bij het lezen.</p>
<div class="actions"><a class="primary" href="/nl/#werkblad">Open het Bijbelwerkblad</a><a href="/nl/handleiding.html">Lees de volledige methode</a></div></div>
<section class="section"><h2>De vijf leeslagen toegepast</h2>
<div class="story-grid">${[
["1. Tekstwaarneming: wat staat er?",study.observation],
["2. Beleving: wat wordt ervaren?",study.experience],
["3. Duiding: wat betekent het?",study.theology],
["4. Belijdenis: bredere samenhang",study.confession],
["5. Toepassing: wat vraagt het?",study.practice]
].map(([h,v])=>`<section class="study-section card"><h2>${e(h)}</h2><p>${e(v)}</p></section>`).join("")}</div></section>
<section class="section"><h2>Vier assen van Het Frame</h2><ol>${study.axes.map(x=>`<li>${e(x)}</li>`).join("")}</ol></section>
<section class="section"><h2>Tekst, gevolgtrekking of toepassing?</h2><p>${e(study.status)}</p><h2>De richtingstoets: ontvangen of grijpen?</h2><p>${e(study.direction)}</p>
<p class="reader-note"><strong>Grens en open vraag:</strong> ${e(study.caveat)}</p></section>
<section class="section"><h2>Zelf verder onderzoeken</h2><p>Controleer de woorden en het verband van ${e(study.ref)} in je eigen Bijbelvertaling. Leg de vier vragen bij de tekst zelf neer en bespreek welke uitleg door een andere waarneming gecorrigeerd zou moeten worden.</p>
<div class="actions"><a class="primary" href="/nl/handleiding.html">Handleiding Het Frame</a><a href="/nl/het-frame/">Alle voorbeeldstudies</a><a href="/nl/parasjot/">Parasja van de week</a></div></section>`;
    const description=`Bestudeer ${study.ref} volgens Het Frame: ${study.topic}. Verken vijf leeslagen, vier assen en de richtingstoets met concrete tekstvragen.`;
    const schemas={"@context":"https://schema.org","@graph":[
      {"@type":"Article","headline":study.title,"description":description,"inLanguage":"nl","mainEntityOfPage":url,
        "author":{"@type":"Organization","name":"Redactie Parasja.nl"},
        "publisher":{"@type":"Organization","name":"Parasja.nl","url":site+"/"},
        "isBasedOn":[site+"/nl/handleiding.html",site+"/nl/het-frame/"]},
      {"@type":"BreadcrumbList","itemListElement":[
        {"@type":"ListItem","position":1,"name":"Parasja.nl","item":site+"/nl/"},
        {"@type":"ListItem","position":2,"name":"Het Frame","item":site+"/nl/het-frame/"},
        {"@type":"ListItem","position":3,"name":study.title,"item":url}]}
    ]};
    shell({lang:"nl",route,title:study.title,description,body,schemas});
  }
  console.log("Frame discovery pages: 2 method descriptions + "+studies.length+" examples written to dist/");
}

buildFramePages();
