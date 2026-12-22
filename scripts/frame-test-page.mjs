// Test page for Het Frame: /frame/testen/ (nl) and /frame/en/test/ (en), plus thank-you pages.
// Written for people without technical background: one subject, one AI, one short form.
// Works without JavaScript; the copy button is a convenience on top of a plain text box.
const WEB3FORMS_KEY='6c740cf3-8560-494a-9086-486c8210b35a'; // same key as the site's contact form

export const TEST={
 nl:{route:'/frame/testen/',other:'/frame/en/test/',thanks:'/frame/testen/bedankt/',lang:'nl',langLink:'English',
  title:'Test Het Frame mee | Arie Alberts',
  desc:'Help Het Frame van Arie Alberts testen: kies een onderwerp uit je eigen leven, voer een gesprek met je AI en vertel in een kort formulier hoe het ging.',
  h1:'Test Het Frame mee',
  lead:'Ik zoek mensen die Het Frame één keer willen proberen op iets uit hun eigen leven en daarna in een paar vragen vertellen hoe het ging. Met je eigen AI, of zonder. Je hoeft niets van de methode te weten. Het kost ongeveer een half uur.',
  aboutTitle:'Wat is Het Frame?',
  about:['Het Frame is een manier van kijken die ik de afgelopen jaren heb uitgewerkt, eerst voor Bijbelstudie en daarna breder. Alles wat we doen heeft een kader, een frame: een gewoonte, een overtuiging, een manier van werken. Zo’n kader bepaalt wat je ziet en wat je niet meer ziet. Meestal weten we niet hoe we eraan gekomen zijn.','Het Frame wil je helpen daar bewust van te worden. Het stelt vier vragen: waar komt het vandaan, waar gaat het heen, wat wil ik er zelf mee, en klopt het met de rest van mijn leven? Daarachter zit één onderscheid dat ik steeds weer tegenkom: ontvang ik iets, of grijp ik het?','Je hoeft niet gelovig te zijn om mee te doen. De methode heeft een Bijbelse wortel, maar de toets aan Bijbel en belijdenis komt alleen als je er zelf om vraagt. En het gaat niet om een cijfer of een oordeel, maar om eerlijk kijken naar iets uit je eigen leven.'],
  whyTitle:'Waarom deze test?',
  why:['Ik wil weten of Het Frame doet wat ik hoop: dat je na een gesprek beter ziet hoe je aan een overtuiging, een gewoonte of een keuze gekomen bent, en wat die met je doet. Dat kan ik niet zelf vaststellen. Ik ken de methode te goed; ik heb mensen nodig die er blanco in stappen.','De AI is daarbij alleen het hulpmiddel. Ik gebruik hem omdat hij de vragen geduldig kan stellen en ik niet bij vijftig gesprekken tegelijk kan zitten. Wil je liever zonder, dan kan dat ook; de vragen staan hieronder ook op papier.','Daarom vraag ik jou om één gesprek te voeren en te vertellen hoe het ging: begreep je de vragen, liet het je iets zien, en waar liep het vast. Ik hoop op vijftig mensen. Elke terugkoppeling telt, ook als het mislukte; juist dan.'],
  whatTitle:'Wat ga je doen?',
  what:['Je kiest een onderwerp uit je eigen leven.','Je voert een gesprek met je AI. Die legt kort uit wat er gebeurt, stelt je een paar vragen en houdt je aan het eind een spiegel voor in gewone taal.','Je vult hieronder een kort formulier in. Dat is het.'],
  s1Title:'Stap 1. Kies een onderwerp',
  s1:['Iets uit je eigen leven waar je over nadenkt. Een gewoonte, een hobby, iets wat je overweegt, een preek of les die je bijbleef, iets op je werk.','Niet een ander mens. De methode kijkt naar wat jij zelf doet en denkt, niet naar anderen.'],
  s1Examples:'Voorbeelden: waterskiën met de kinderen, elke avond het journaal kijken, een nieuwe baan overwegen, een cursus die je wilt volgen, het gesprek na de kerkdienst.',
  s2Title:'Stap 2. Welke AI gebruik je?',
  s2Lead:'Kies hieronder. Je komt dan bij de uitleg die bij jou past. Bij alle drie werkt het ook met een gratis account.',
  choices:[['#chatgpt','ChatGPT'],['#gemini','Gemini'],['#claude','Claude'],['#geen','Ik heb geen AI of weet het niet'],['#zonder-ai','Ik wil geen AI gebruiken']],
  fileHref:'/frame/FRAME-METHODE.txt',
  noai:{title:'Zonder AI: de vragen op papier',
    lead:['Wil je bewust geen AI gebruiken? Dat kan. De methode vraagt alleen dat de waarneming van jou zelf komt; wie de vragen stelt, maakt niet uit. Hieronder staan dezelfde twaalf vragen. Vul ze hier in, of kopieer ze en stuur je antwoorden via WhatsApp of e-mail.','Antwoord in je eigen woorden, kort mag, en een vraag overslaan mag ook. Ik lees je antwoorden zelf en stuur je, als je dat wilt, terug wat ik erin zie. Jij zegt dan of het klopt. Er is geen goed of fout.'],
    subjectLabel:'Je onderwerp, en waarom juist nu?',
    groups:[['Plaats en lichaam',['Waar ben je als dit speelt, met wie, en naar welke ongeschreven regels voeg je je?','Wat doet het met je lichaam, en waar merk je dat het eerst?','Wat kun je al zonder dat iemand het je heeft uitgelegd, en van wie heb je dat afgekeken?','Wat voel of wil je nog voordat je erover nadenkt?']],
      ['Aandacht en beleving',['Waar is je aandacht: bij techniek en resultaat, of bij het geheel en de anderen?','Wat heb je hier niet in de hand, en wat gebeurt er in je als dat tegenzit?','Wat trekt je er steeds opnieuw naartoe?','Hoe vertel je erover, en wat laat je dan weg?']],
      ['Herkomst en hoop',['Welke vaste momenten of gewoontes heb je eromheen gemaakt?','Naar wie luister je hierin, en waarom juist naar hem of haar?','Hoe is het bij jou begonnen, en was het ergens een antwoord op?','Wat hoop je dat het je geeft, en wat zou je verliezen als het wegviel?']]],
    copyTitle:'Liever via WhatsApp of e-mail?',copyLead:'Kopieer de vragen hieronder, stuur ze naar jezelf of naar degene die meedoet, en stuur de antwoorden terug naar degene van wie je de link kreeg, of via het <a href="/nl/contact.html">contactformulier</a>.',
    copyIntro:'Twaalf vragen van Het Frame (Arie Alberts, parasja.nl/frame/testen). Kies iets uit je eigen leven waar je over nadenkt, geen ander mens. Antwoord in je eigen woorden; overslaan mag.\n\nJe onderwerp, en waarom juist nu?\n',
    subject:'Test Het Frame: vragenlijst zonder AI'},
  consent:{how:'Hoe wil je dit insturen?',howOpts:['Anoniem','Met mijn naam'],
    mirror:'Ik wil terugkrijgen wat Arie erin ziet (de spiegel).',results:'Ik wil op de hoogte blijven van de uitkomsten van het onderzoek.',
    emailNote:'Vul je e-mail in als je een van de twee vakjes aankruist. Je adres wordt alleen daarvoor gebruikt.'},
  platforms:[
   ['chatgpt','ChatGPT','Werkt met een gratis account.',[
     'Download het bestand <a href="/frame/FRAME-METHODE.txt" download>FRAME-METHODE.txt</a> en onthoud waar het staat (meestal in de map Downloads).',
     'Ga naar <a href="https://chatgpt.com">chatgpt.com</a> en begin een nieuw gesprek.',
     'Klik op het plusje (+) links in het typvak en voeg het bestand toe.',
     'Kopieer de starttekst van stap 3, plak die in het typvak en zet je onderwerp erbij. Verstuur.',
     'Heb je ChatGPT Plus? Dan kun je ook de plugin installeren; zie <a href="/frame/installeren/">de installatiepagina</a>. Voor deze test is dat niet nodig.']],
   ['gemini','Gemini','Werkt met een gratis Google-account.',[
     'Makkelijkste weg: open <a href="https://gemini.google.com/customize/skills/d/1pakc9PAQqNhX5oOcgXauIlhCoDN1_tMW">de vaardigheid het-frame</a> en voeg haar toe.',
     'Begin een nieuw gesprek en typ: „Gebruik de vaardigheid het-frame. Onderzoek dit met Het Frame:” en daarna je onderwerp.',
     'Lukt dat niet? Download dan <a href="/frame/FRAME-METHODE.txt" download>FRAME-METHODE.txt</a>, voeg het met het plusje (+) toe aan een nieuw gesprek en plak de starttekst van stap 3 erbij.']],
   ['claude','Claude','Werkt met een gratis account.',[
     'Download het bestand <a href="/frame/FRAME-METHODE.txt" download>FRAME-METHODE.txt</a>.',
     'Ga naar <a href="https://claude.ai">claude.ai</a> en begin een nieuw gesprek.',
     'Klik op het plusje (+) in het typvak en voeg het bestand toe.',
     'Kopieer de starttekst van stap 3, plak die in het typvak en zet je onderwerp erbij. Verstuur.',
     'Gebruik je Claude vaker? Dan kun je de skill vast installeren; zie <a href="/frame/installeren/">de installatiepagina</a>.']],
   ['geen','Ik heb geen AI of weet het niet','Je kunt gratis beginnen.',[
     'Heb je een Google-account (Gmail)? Ga dan naar <a href="https://gemini.google.com">gemini.google.com</a>; je bent dan al ingelogd. Volg daarna de uitleg bij Gemini hierboven.',
     'Anders kun je gratis een account maken bij <a href="https://chatgpt.com">chatgpt.com</a> of <a href="https://claude.ai">claude.ai</a>. Volg daarna de uitleg bij ChatGPT of Claude.',
     'Het AI-antwoord bovenaan Google of Bing is niet geschikt. Dat kan het bestand niet lezen en houdt het gesprek niet vast.',
     'Kom je er niet uit? Vul dan toch het formulier in en schrijf waar het stokte. Ook dat helpt.']]],
  s3Title:'Stap 3. De starttekst',
  s3Lead:'Kopieer deze tekst en plak hem in je AI, samen met het bestand. Zet achter de dubbele punt in de eerste regel je onderwerp.',
  prompt:(p)=>'Mijn onderwerp: \n\n'+p.replace('Onderzoek [onderwerp] met','Onderzoek mijn onderwerp met'),
  copy:'Kopieer de tekst',copied:'Gekopieerd',
  expectTitle:'Wat kun je verwachten?',
  expect:['De AI begint met een korte uitleg en vraagt of je samen stap voor stap wilt werken of alles in één keer wilt. Kies voor deze test: samen, stap voor stap.','Daarna vraagt de AI naar jouw eigen waarneming: wat de aanleiding was, wat je opviel, wat je er zelf van vindt. Antwoord in je eigen woorden. Een vraag overslaan mag.','Aan het eind krijg je een spiegel in gewone taal en een paar andere invalshoeken. Vraag gerust door.','Het hoeft niet perfect te gaan. Als het vastloopt of raar wordt, is juist dat nuttig om te horen.'],
  s4Title:'Stap 4. Vertel hoe het ging',
  s4Lead:'Vijf korte vragen en twee vakken om te schrijven. Anoniem insturen mag.',
  subject:'Test Het Frame: terugkoppeling via parasja.nl',
  q:{ai:'Welke AI heb je gebruikt?',aiOpts:['ChatGPT','Gemini','Claude','Anders'],
     plan:'Had je een betaald abonnement?',planOpts:['Ja','Nee','Weet ik niet'],
     mode:'Hoe heb je gewerkt?',modeOpts:['Samen, stap voor stap','Alles in één keer','Weet ik niet meer'],
     clear:'Begreep je wat er van je gevraagd werd?',clearOpts:['Ja','Grotendeels','Nee'],
     saw:'Liet het gesprek je iets zien over je onderwerp dat je nog niet zo had bekeken?',sawOpts:['Ja','Een beetje','Nee'],
     stuck:'Waar liep het vast, of waar werd het onduidelijk?',change:'Wat zou je veranderen?',
     time:'Hoe lang duurde het?',timeOpts:['Korter dan een kwartier','Een kwartier tot een half uur','Een half uur tot een uur','Langer dan een uur'],
     transcript:'Wil je het hele gesprek meesturen? Kopieer het en plak het hier (mag leeg).',
     name:'Je naam (mag leeg)',email:'Je e-mail',
     send:'Versturen',privacy:'Je antwoorden gaan alleen naar Arie Alberts en worden gebruikt om de methode te verbeteren.'},
  thanksTitle:'Dank je wel',
  thanksText:['Je antwoorden zijn verstuurd.','Ken je nog iemand die mee wil testen? Stuur dan deze link door: <a href="https://www.parasja.nl/frame/testen/">www.parasja.nl/frame/testen/</a>.','Wil je meer weten over de methode? Lees <a href="/nl/het-frame/">Het Frame</a> of de <a href="/frame/HET-FRAME-v6-0.pdf">volledige definitie (PDF)</a>.'],
  back:'Terug naar de testpagina'},
 en:{route:'/frame/en/test/',other:'/frame/testen/',thanks:'/frame/en/test/thanks/',lang:'en',langLink:'Nederlands',
  title:'Help test The Frame | Arie Alberts',
  desc:'Help test The Frame by Arie Alberts: pick a subject from your own life, have a conversation with your AI and tell us in a short form how it went.',
  h1:'Help test The Frame',
  lead:'I am looking for people willing to try The Frame once on something from their own life and then answer a few questions about how it went. With your own AI, or without. You need to know nothing about the method. It takes about half an hour.',
  aboutTitle:'What is The Frame?',
  about:['The Frame is a way of looking that I have worked out over the past years, first for Bible study and then more widely. Everything we do has a frame: a habit, a conviction, a way of working. Such a frame decides what you see and what you no longer see. Usually we do not know how we came by it.','The Frame wants to help you become aware of that. It asks four questions: where does it come from, where is it going, what do I myself want with it, and does it fit with the rest of my life? Behind that lies one distinction I keep meeting: am I receiving something, or grasping it?','You do not need to be a believer to take part. The method has a biblical root, but the test against Bible and confession comes only if you ask for it yourself. And it is not about a grade or a verdict, but about looking honestly at something from your own life.'],
  whyTitle:'Why this test?',
  why:['I want to know whether The Frame does what I hope: that after a conversation you see more clearly how you came by a conviction, a habit or a choice, and what it does to you. I cannot establish that myself. I know the method too well; I need people who step in blank.','The AI is only the tool here. I use it because it can ask the questions patiently and I cannot sit in on fifty conversations at once. If you would rather do without, that is possible too; the questions are also below on paper.','So I am asking you to have one conversation and tell me how it went: did you understand the questions, did it show you something, and where did it get stuck. I hope for fifty people. Every response counts, also when it failed; especially then.'],
  whatTitle:'What will you do?',
  what:['You pick a subject from your own life.','You have a conversation with your AI. It briefly explains what happens, asks you a few questions and at the end holds up a mirror in plain words.','You fill in a short form below. That is all.'],
  s1Title:'Step 1. Pick a subject',
  s1:['Something from your own life you think about. A habit, a hobby, something you are considering, a sermon or lesson that stayed with you, something at work.','Not another person. The method looks at what you yourself do and think, not at others.'],
  s1Examples:'Examples: water-skiing with the children, watching the news every evening, considering a new job, a course you want to take, the conversation after the church service.',
  s2Title:'Step 2. Which AI do you use?',
  s2Lead:'Choose below and you will land on the instructions that fit you. All three also work with a free account.',
  choices:[['#chatgpt','ChatGPT'],['#gemini','Gemini'],['#claude','Claude'],['#none','I have no AI or do not know'],['#without-ai','I prefer not to use AI']],
  fileHref:'/frame/FRAME-METHOD-EN.txt',
  noai:{title:'Without AI: the questions on paper',
    lead:['Do you deliberately avoid AI? That is fine. The method only asks that the observation comes from you yourself; who asks the questions does not matter. Below are the same twelve questions. Fill them in here, or copy them and send your answers by WhatsApp or e-mail.','Answer in your own words, briefly if you like, and skipping a question is fine. I read your answers myself and, if you want, send back what I see in them. You then say whether it fits. There is no right or wrong.'],
    subjectLabel:'Your subject, and why now?',
    groups:[['Place and body',['Where are you when this is at play, with whom, and which unwritten rules do you follow?','What does it do to your body, and where do you notice it first?','What can you already do without anyone explaining it, and from whom did you pick it up?','What do you feel or want before you think about it?']],
      ['Attention and experience',['Where is your attention: on technique and result, or on the whole and the others?','What is beyond your control here, and what happens in you when it goes against you?','What draws you back to it again and again?','How do you talk about it, and what do you leave out?']],
      ['Origin and hope',['Which fixed moments or habits have you built around it?','Whom do you listen to in this, and why that person?','How did it start for you, and was it an answer to something?','What do you hope it gives you, and what would you lose if it fell away?']]],
    copyTitle:'Prefer WhatsApp or e-mail?',copyLead:'Copy the questions below, send them to yourself or to the person taking part, and send the answers back to whoever gave you the link, or through the <a href="/en/contact.html">contact form</a>.',
    copyIntro:'Twelve questions from The Frame (Arie Alberts, parasja.nl/frame/en/test). Pick something from your own life you think about, not another person. Answer in your own words; skipping is fine.\n\nYour subject, and why now?\n',
    subject:'Test The Frame: questionnaire without AI'},
  consent:{how:'How do you want to send this?',howOpts:['Anonymously','With my name'],
    mirror:'I would like to receive what Arie sees in it (the mirror).',results:'I would like to be kept informed of the outcomes of the study.',
    emailNote:'Fill in your e-mail if you tick either box. Your address is used only for that.'},
  platforms:[
   ['chatgpt','ChatGPT','Works with a free account.',[
     'Download the file <a href="/frame/FRAME-METHOD-EN.txt" download>FRAME-METHOD-EN.txt</a> and remember where it is (usually the Downloads folder).',
     'Go to <a href="https://chatgpt.com">chatgpt.com</a> and start a new chat.',
     'Click the plus (+) on the left of the text box and add the file.',
     'Copy the starter text from step 3, paste it into the text box and add your subject. Send.',
     'Do you have ChatGPT Plus? Then you can also install the plugin; see <a href="/frame/en/install/">the installation page</a>. It is not needed for this test.']],
   ['gemini','Gemini','Works with a free Google account.',[
     'Easiest: open <a href="https://gemini.google.com/customize/skills/d/1pakc9PAQqNhX5oOcgXauIlhCoDN1_tMW">the skill het-frame</a> (Dutch instructions; the conversation follows your language) and add it.',
     'Start a new chat and type: “Use the skill het-frame. Examine this with The Frame:” followed by your subject.',
     'Does that fail? Download <a href="/frame/FRAME-METHOD-EN.txt" download>FRAME-METHOD-EN.txt</a>, add it to a new chat with the plus (+) and paste the starter text from step 3.']],
   ['claude','Claude','Works with a free account.',[
     'Download the file <a href="/frame/FRAME-METHOD-EN.txt" download>FRAME-METHOD-EN.txt</a>.',
     'Go to <a href="https://claude.ai">claude.ai</a> and start a new chat.',
     'Click the plus (+) in the text box and add the file.',
     'Copy the starter text from step 3, paste it into the text box and add your subject. Send.',
     'Do you use Claude more often? Then you can install the skill permanently; see <a href="/frame/en/install/">the installation page</a>.']],
   ['none','I have no AI or do not know','You can start for free.',[
     'Do you have a Google account (Gmail)? Go to <a href="https://gemini.google.com">gemini.google.com</a>; you are already signed in. Then follow the Gemini instructions above.',
     'Otherwise you can create a free account at <a href="https://chatgpt.com">chatgpt.com</a> or <a href="https://claude.ai">claude.ai</a>. Then follow the ChatGPT or Claude instructions.',
     'The AI answer at the top of Google or Bing is not suitable. It cannot read the file and does not keep the conversation.',
     'Stuck? Fill in the form anyway and write where it stopped. That helps too.']]],
  s3Title:'Step 3. The starter text',
  s3Lead:'Copy this text and paste it into your AI, together with the file. Put your subject after the colon in the first line.',
  prompt:(p)=>'My subject: \n\n'+p.replace('Examine [subject] with','Examine my subject with'),
  copy:'Copy the text',copied:'Copied',
  expectTitle:'What to expect',
  expect:['The AI starts with a short explanation and asks whether you want to work together step by step or get everything at once. For this test choose: together, step by step.','Then the AI asks for your own observation: what the occasion was, what struck you, what you think of it yourself. Answer in your own words. Skipping a question is fine.','At the end you get a mirror in plain words and a few other angles. Feel free to ask further.','It does not have to go perfectly. If it gets stuck or strange, that is exactly what is useful to hear.'],
  s4Title:'Step 4. Tell us how it went',
  s4Lead:'Five short questions and two boxes to write in. You may send it anonymously.',
  subject:'Test The Frame: feedback via parasja.nl',
  q:{ai:'Which AI did you use?',aiOpts:['ChatGPT','Gemini','Claude','Other'],
     plan:'Did you have a paid plan?',planOpts:['Yes','No','Not sure'],
     mode:'How did you work?',modeOpts:['Together, step by step','All at once','Do not remember'],
     clear:'Did you understand what was asked of you?',clearOpts:['Yes','Mostly','No'],
     saw:'Did the conversation show you something about your subject you had not looked at that way before?',sawOpts:['Yes','A little','No'],
     stuck:'Where did it get stuck, or where did it become unclear?',change:'What would you change?',
     time:'How long did it take?',timeOpts:['Less than fifteen minutes','Fifteen to thirty minutes','Half an hour to an hour','More than an hour'],
     transcript:'Would you like to send the whole conversation? Copy it and paste it here (may stay empty).',
     name:'Your name (may stay empty)',email:'Your e-mail',
     send:'Send',privacy:'Your answers go only to Arie Alberts and are used to improve the method.'},
  thanksTitle:'Thank you',
  thanksText:['Your answers have been sent.','Do you know someone else who would like to test? Pass on this link: <a href="https://www.parasja.nl/frame/en/test/">www.parasja.nl/frame/en/test/</a>.','Want to know more about the method? Read <a href="/en/the-frame/">The Frame</a> or the <a href="/frame/HET-FRAME-v6-0.pdf">full definition (PDF, Dutch)</a>.'],
  back:'Back to the test page'}};

const CSS=':root{--paper:#f8f4ef;--white:#fffdfa;--ink:#261d16;--muted:#615248;--border:#ded1c6;--accent:#954c28;--accent-dark:#6c2c0e}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:18px/1.7 "Work Sans",Arial,sans-serif}main{max-width:820px;margin:auto;padding:28px 22px 60px}nav a{margin-right:16px;font-size:15px;white-space:nowrap;display:inline-block}a{color:var(--accent-dark)}h1,h2,h3{font-family:"Source Serif 4",Georgia,serif;line-height:1.2}h1{font-size:clamp(34px,5vw,50px);margin:26px 0 16px}h2{font-size:27px;margin:40px 0 10px}h3{font-size:22px;margin:0 0 6px}.lead{font:400 21px/1.6 "Source Serif 4",Georgia,serif}.card{background:var(--white);border:1px solid var(--border);border-radius:6px;padding:22px 24px;margin:18px 0}.state{color:var(--muted);font-size:16px;margin:0 0 8px}ol,ul{padding-left:22px;margin:0}li{margin:0 0 10px}.choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:16px 0}.choices a{display:block;text-align:center;background:var(--white);border:2px solid var(--accent);border-radius:8px;padding:18px 12px;font-size:20px;font-weight:600;text-decoration:none;color:var(--accent-dark)}.choices a:hover{background:#eee5da}.card:target{border-color:var(--accent);box-shadow:0 0 0 3px #e9d3c5}textarea.prompt{width:100%;min-height:260px;font:16px/1.55 ui-monospace,Consolas,monospace;padding:12px;border:1px solid var(--border);border-radius:4px;background:#f3ede6;color:var(--ink)}button,.btn{font:600 18px Arial,sans-serif;background:var(--accent);color:#fff;border:0;border-radius:6px;padding:12px 22px;cursor:pointer;margin-top:10px}button:hover{background:var(--accent-dark)}fieldset{border:0;padding:0;margin:0 0 22px}legend,label.block{font-weight:600;display:block;margin:0 0 6px}.opt{display:block;margin:6px 0;font-weight:400}.opt input{width:22px;height:22px;vertical-align:middle;margin-right:10px}input[type=text],input[type=email],select,textarea.field{width:100%;font:17px Arial,sans-serif;padding:10px;border:1px solid var(--border);border-radius:4px;background:var(--white);color:var(--ink)}textarea.field{min-height:110px}.small{color:var(--muted);font-size:15px}footer{color:var(--muted);font-size:14px;border-top:1px solid var(--border);margin-top:40px;padding-top:16px}@media(max-width:600px){.choices{grid-template-columns:1fr}body{font-size:17px}}@media(prefers-color-scheme:dark){:root{--paper:#151e22;--white:#1d282d;--ink:#e8eeee;--muted:#a9b6b9;--border:#33444a;--accent:#b8643a;--accent-dark:#f0b896}.choices a:hover,textarea.prompt{background:#24333a}.card:target{box-shadow:0 0 0 3px #4a3a30}}';

function head(t,site,route,title,desc,noindex){
  const nl=TEST.nl.route,en=TEST.en.route;
  return '<!doctype html><html lang="'+t.lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+'</title><meta name="description" content="'+desc+'">'+(noindex?'<meta name="robots" content="noindex">':'<link rel="canonical" href="'+site+route+'"><link rel="alternate" hreflang="nl" href="'+site+nl+'"><link rel="alternate" hreflang="en" href="'+site+en+'"><link rel="alternate" hreflang="x-default" href="'+site+nl+'">')+'<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><style>'+CSS+'</style></head><body><main>'
  +'<nav aria-label="'+(t.lang==='nl'?'Navigatie':'Navigation')+'"><a href="/">Parasja.nl</a><a href="'+(t.lang==='nl'?'/nl/het-frame/':'/en/the-frame/')+'">'+(t.lang==='nl'?'Over Het Frame':'About The Frame')+'</a><a href="'+(t.lang==='nl'?'/frame/installeren/':'/frame/en/install/')+'">'+(t.lang==='nl'?'Installeren':'Install')+'</a><a href="'+t.other+'">'+t.langLink+'</a></nav>';
}
const foot=(t)=>'<footer>Het Frame · Arie Alberts · <a href="/frame/HET-FRAME-v6-0.pdf">'+(t.lang==='nl'?'Definitie v6.0':'Definition v6.0')+'</a></footer></main></body></html>';

export function testPage(lang,site,esc,starter){
  const t=TEST[lang],q=t.q;
  const radios=(name,label,opts,other)=>'<fieldset><legend>'+esc(label)+'</legend>'+opts.map((o,i)=>'<label class="opt"><input type="radio" name="'+name+'" value="'+esc(o)+'"'+(i===0?' required':'')+'>'+esc(o)+'</label>').join('')+(other?'<input type="text" name="'+name+'_other" aria-label="'+esc(other)+'" placeholder="'+esc(other)+'">':'')+'</fieldset>';
  const area=(name,label)=>'<label class="block" for="'+name+'">'+esc(label)+'</label><textarea class="field" id="'+name+'" name="'+name+'"></textarea><div style="height:18px"></div>';
  const promptText=t.prompt(starter);
  const c=t.consent,n=t.noai;
  const consent=(pfx)=>'<fieldset><legend>'+esc(c.how)+'</legend>'+c.howOpts.map((o,i)=>'<label class="opt"><input type="radio" name="how" value="'+esc(o)+'"'+(i===0?' checked':'')+'>'+esc(o)+'</label>').join('')+'</fieldset>'
    +'<label class="block" for="'+pfx+'name">'+esc(q.name)+'</label><input type="text" id="'+pfx+'name" name="name"><div style="height:18px"></div>'
    +'<fieldset><label class="opt"><input type="checkbox" name="wants_mirror" value="ja" class="needs-email">'+esc(c.mirror)+'</label><label class="opt"><input type="checkbox" name="wants_results" value="ja" class="needs-email">'+esc(c.results)+'</label></fieldset>'
    +'<label class="block" for="'+pfx+'email">'+esc(q.email)+'</label><input type="email" id="'+pfx+'email" name="email" class="email-field"><p class="small">'+esc(c.emailNote)+'</p>';
  let qn=0;
  const noaiCopy=n.copyIntro+n.groups.map(([g,qs])=>'\n'+g+'\n'+qs.map(x=>(++qn)+'. '+x).join('\n')).join('\n')+'\n';
  qn=0;
  const noaiSection='<section class="card" id="'+(lang==='nl'?'zonder-ai':'without-ai')+'"><h3>'+esc(n.title)+'</h3>'+n.lead.map(x=>'<p>'+esc(x)+'</p>').join('')
    +'<form action="https://api.web3forms.com/submit" method="POST">'
    +'<input type="hidden" name="access_key" value="'+WEB3FORMS_KEY+'"><input type="hidden" name="subject" value="'+esc(n.subject)+'"><input type="hidden" name="from_name" value="Parasja.nl Frame-test"><input type="hidden" name="redirect" value="'+site+t.thanks+'"><input type="hidden" name="page" value="'+site+t.route+'"><input type="hidden" name="route" value="zonder-ai"><input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">'
    +'<label class="block" for="n_subject">'+esc(n.subjectLabel)+'</label><textarea class="field" id="n_subject" name="onderwerp" required></textarea><div style="height:18px"></div>'
    +n.groups.map(([g,qs])=>'<h3>'+esc(g)+'</h3>'+qs.map(x=>{qn++;return '<label class="block" for="q'+qn+'">'+qn+'. '+esc(x)+'</label><textarea class="field" id="q'+qn+'" name="q'+qn+'"></textarea><div style="height:18px"></div>'}).join('')).join('')
    +consent('n_')+'<button type="submit">'+esc(q.send)+'</button><p class="small">'+esc(q.privacy)+'</p></form>'
    +'<h3 style="margin-top:28px">'+esc(n.copyTitle)+'</h3><p>'+n.copyLead+'</p><textarea class="prompt" id="questions" readonly style="min-height:200px">'+esc(noaiCopy)+'</textarea><button type="button" class="copybtn" data-for="questions" hidden>'+esc(t.copy)+'</button></section>';
  return head(t,site,t.route,esc(t.title),esc(t.desc),false)
  +'<h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p>'
  +'<h2>'+esc(t.aboutTitle)+'</h2>'+t.about.map(x=>'<p>'+esc(x)+'</p>').join('')
  +'<h2>'+esc(t.whyTitle)+'</h2>'+t.why.map(x=>'<p>'+esc(x)+'</p>').join('')
  +'<section class="card"><h3>'+esc(t.whatTitle)+'</h3><ol>'+t.what.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></section>'
  +'<h2>'+esc(t.s1Title)+'</h2>'+t.s1.map(x=>'<p>'+esc(x)+'</p>').join('')+'<p class="small">'+esc(t.s1Examples)+'</p>'
  +'<h2>'+esc(t.s2Title)+'</h2><p>'+esc(t.s2Lead)+'</p><div class="choices">'+t.choices.map(([h,l])=>'<a href="'+h+'">'+esc(l)+'</a>').join('')+'</div>'
  +t.platforms.map(([id,name,state,steps])=>'<section class="card" id="'+id+'"><h3>'+esc(name)+'</h3><p class="state">'+esc(state)+'</p><ol>'+steps.map(x=>'<li>'+x+'</li>').join('')+'</ol></section>').join('')
  +noaiSection
  +'<h2>'+esc(t.s3Title)+'</h2><p>'+esc(t.s3Lead)+'</p><textarea class="prompt" id="starter" readonly>'+esc(promptText)+'</textarea><button type="button" class="copybtn" data-for="starter" hidden>'+esc(t.copy)+'</button>'
  +'<section class="card"><h3>'+esc(t.expectTitle)+'</h3><ul>'+t.expect.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></section>'
  +'<h2 id="formulier">'+esc(t.s4Title)+'</h2><p>'+esc(t.s4Lead)+'</p>'
  +'<form class="card" action="https://api.web3forms.com/submit" method="POST">'
  +'<input type="hidden" name="access_key" value="'+WEB3FORMS_KEY+'"><input type="hidden" name="subject" value="'+esc(t.subject)+'"><input type="hidden" name="from_name" value="Parasja.nl Frame-test"><input type="hidden" name="redirect" value="'+site+t.thanks+'"><input type="hidden" name="page" value="'+site+t.route+'"><input type="hidden" name="package_version" value="'+esc(starter.match(/(\d+\.\d+)\)/)?.[1]||'')+'"><input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">'
  +radios('ai',q.ai,q.aiOpts,q.aiOpts[3])+radios('plan',q.plan,q.planOpts)+radios('mode',q.mode,q.modeOpts)+radios('clear',q.clear,q.clearOpts)+radios('saw',q.saw,q.sawOpts)
  +area('stuck',q.stuck)+area('change',q.change)
  +'<label class="block" for="time">'+esc(q.time)+'</label><select id="time" name="time">'+q.timeOpts.map(o=>'<option>'+esc(o)+'</option>').join('')+'</select><div style="height:18px"></div>'
  +area('transcript',q.transcript)
  +consent('')+'<button type="submit">'+esc(q.send)+'</button><p class="small">'+esc(q.privacy)+'</p></form>'
  +'<script>(function(){if(navigator.clipboard)document.querySelectorAll(".copybtn").forEach(function(b){b.hidden=false;b.onclick=function(){navigator.clipboard.writeText(document.getElementById(b.dataset.for).value).then(function(){b.textContent='+JSON.stringify(t.copied)+';setTimeout(function(){b.textContent='+JSON.stringify(t.copy)+'},2500)})}});document.querySelectorAll("form").forEach(function(f){var e=f.querySelector(".email-field");if(!e)return;var u=function(){e.required=[].some.call(f.querySelectorAll(".needs-email"),function(x){return x.checked})};f.addEventListener("change",u);u()})})()</script>'
  +foot(t);
}

export function thanksPage(lang,site,esc){
  const t=TEST[lang];
  return head(t,site,t.thanks,esc(t.thanksTitle)+' | Het Frame',esc(t.thanksText[0]),true)
  +'<h1>'+esc(t.thanksTitle)+'</h1>'+t.thanksText.map(x=>'<p class="lead">'+x+'</p>').join('')+'<p><a href="'+t.route+'">'+esc(t.back)+'</a></p>'+foot(t);
}
