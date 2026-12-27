// Test page for Het Frame: /frame/testen/ (nl) and /frame/en/test/ (en), plus thank-you pages.
// A step-by-step flow: one choice per screen. Without JavaScript all screens show in order and the form still posts.
const WEB3FORMS_KEY='6c740cf3-8560-494a-9086-486c8210b35a'; // same key as the site's contact form
const GEMINI_SKILL='https://gemini.google.com/customize/skills/d/1pakc9PAQqNhX5oOcgXauIlhCoDN1_tMW';

export const TEST={
 nl:{route:'/frame/testen/',other:'/frame/en/test/',thanks:'/frame/testen/bedankt/',lang:'nl',langLink:'English',
  title:'Test Het Frame mee | Arie Alberts',
  desc:'Help Het Frame van Arie Alberts testen: kies iets uit je eigen leven, beantwoord een paar vragen met of zonder AI en vertel hoe het ging.',
  h1:'Test Het Frame mee',
  lead:['Ik zoek mensen die Het Frame één keer willen proberen op iets uit hun eigen leven. Met je eigen AI, of zonder. Je hoeft niets van de methode te weten en het kost een half uur.','Ik wil weten of Het Frame doet wat ik hoop: dat je na afloop beter ziet hoe je aan een overtuiging, een gewoonte of een keuze gekomen bent, en wat die met je doet. Dat kan ik niet zelf vaststellen; ik ken de methode te goed. Ik heb mensen nodig die er blanco in stappen.'],
  moreTitle:'Wat is Het Frame? (lees meer)',
  more:['Het Frame is een manier van kijken die ik de afgelopen jaren heb uitgewerkt, eerst voor Bijbelstudie en daarna breder. Alles wat we doen heeft een kader, een frame: een gewoonte, een overtuiging, een manier van werken. Zo’n kader bepaalt wat je ziet en wat je niet meer ziet. Meestal weten we niet hoe we eraan gekomen zijn.','Het Frame wil je helpen daar bewust van te worden. Het stelt vier vragen: waar komt het vandaan, waar gaat het heen, wat wil ik er zelf mee, en klopt het met de rest van mijn leven? Daarachter zit één onderscheid dat ik steeds weer tegenkom: ontvang ik iets, of grijp ik het?','Je hoeft niet gelovig te zijn om mee te doen. De methode heeft een Bijbelse wortel, maar de toets aan Bijbel en belijdenis komt alleen als je er zelf om vraagt. Het gaat niet om een cijfer of een oordeel, maar om eerlijk kijken naar iets uit je eigen leven. Elke terugkoppeling telt, ook als het mislukte; juist dan.'],
  start:'Meedoen',next:'Verder',back:'Terug',send:'Versturen',stepOf:(a,b)=>'Stap '+a+' van '+b,
  need:'Maak eerst een keuze.',needEmail:'Vul je e-mail in, anders kan ik je niet bereiken.',
  s1:{title:'Hoe wil je meedoen?',lead:'Je antwoorden worden gebruikt om de methode te verbeteren; daar is de test voor. Wie je bent hoef je niet te vertellen.',
      how:'Anoniem of met je naam?',howOpts:['Anoniem','Met mijn naam'],name:'Je naam',
      inform:'Houd mij op de hoogte van de uitkomsten van het onderzoek.',email:'Je e-mail',emailNote:'Alleen nodig als je op de hoogte wilt blijven. Je adres wordt nergens anders voor gebruikt.'},
  s2:{title:'Met of zonder AI?',lead:'Allebei is goed. Met een AI voer je een gesprek; zonder beantwoord je dezelfde vragen op papier.',
      opts:[['ai','Met een AI','ChatGPT, Gemini of Claude stelt je de vragen. Werkt ook met een gratis account.'],['paper','Zonder AI','Je vult de twaalf vragen hier zelf in. Niets installeren.']]},
  s3:{title:'Welke AI gebruik je?',opts:[['chatgpt','ChatGPT'],['gemini','Gemini'],['claude','Claude'],['none','Ik heb er nog geen']]},
  subjectTitle:'Kies een onderwerp',
  subject:['Iets uit je eigen leven dat terugkomt: een gewoonte, een hobby, iets wat je steeds weer doet of denkt, een overtuiging, iets op je werk.','Niet een ander mens, en liever niet één losse gebeurtenis. Is het toch een gebeurtenis (een ongeluk, een gesprek, een ontslag), neem dan wat je sindsdien doet of denkt; daar gaan de vragen over.'],
  subjectExamples:'Voorbeelden: waterskiën met de kinderen, elke avond het journaal kijken, een nieuwe baan overwegen, een cursus die je wilt volgen, het gesprek na de kerkdienst.',
  subjectLabel:'Je onderwerp, en waarom juist nu?',
  ai:{title:'Zo doe je het',
    steps:{chatgpt:['Download <a href="/frame/FRAME-METHODE.txt" download>FRAME-METHODE.txt</a> (komt in je map Downloads).','Ga naar <a href="https://chatgpt.com" target="_blank" rel="noopener">chatgpt.com</a> en begin een nieuw gesprek.','Klik op het plusje (+) in het typvak en voeg het bestand toe.','Plak de starttekst hieronder in het typvak, zet je onderwerp erbij en verstuur.'],
      gemini:['Open <a href="'+GEMINI_SKILL+'" target="_blank" rel="noopener">de vaardigheid het-frame</a> en voeg haar toe (een gratis Google-account is genoeg).','Begin een nieuw gesprek in Gemini.','Plak de starttekst hieronder, zet je onderwerp erbij en verstuur.','Lukt de vaardigheid niet? Download dan <a href="/frame/FRAME-METHODE.txt" download>FRAME-METHODE.txt</a>, voeg het met het plusje (+) toe en plak de starttekst.'],
      claude:['Download <a href="/frame/FRAME-METHODE.txt" download>FRAME-METHODE.txt</a> (komt in je map Downloads).','Ga naar <a href="https://claude.ai" target="_blank" rel="noopener">claude.ai</a> en begin een nieuw gesprek.','Klik op het plusje (+) in het typvak en voeg het bestand toe.','Plak de starttekst hieronder in het typvak, zet je onderwerp erbij en verstuur.'],
      none:['Heb je een Google-account (Gmail)? Ga dan naar <a href="https://gemini.google.com" target="_blank" rel="noopener">gemini.google.com</a>; je bent al ingelogd. Anders kun je gratis een account maken bij <a href="https://chatgpt.com" target="_blank" rel="noopener">chatgpt.com</a> of <a href="https://claude.ai" target="_blank" rel="noopener">claude.ai</a>.','Download <a href="/frame/FRAME-METHODE.txt" download>FRAME-METHODE.txt</a>.','Begin een nieuw gesprek, klik op het plusje (+) en voeg het bestand toe.','Plak de starttekst hieronder, zet je onderwerp erbij en verstuur.','Het AI-antwoord bovenaan Google of Bing is niet geschikt; dat kan het bestand niet lezen.']},
    promptTitle:'De starttekst',promptLead:'Zet achter de dubbele punt in de eerste regel je onderwerp.',fileWarn:'Vergeet het bestand niet. Eerst het plusje (+) en FRAME-METHODE.txt toevoegen, dan deze tekst plakken. Zonder bestand vraagt de AI erom en gebeurt er verder niets.',copy:'Kopieer de tekst',copied:'Gekopieerd',
    expectTitle:'Wat kun je verwachten?',
    expect:['De AI begint met een korte uitleg en vraagt of je samen stap voor stap wilt werken of alles in één keer. Kies samen, stap voor stap; daar gaat de test over.','Daarna vraagt de AI naar jouw eigen waarneming: wat de aanleiding was, wat je opviel, wat je er zelf van vindt. Antwoord in je eigen woorden. Overslaan mag.','Aan het eind krijg je een spiegel in gewone taal en een paar andere invalshoeken. Vraag gerust door.','Het hoeft niet perfect te gaan. Als het vastloopt of raar wordt, is juist dat nuttig om te horen.'],
    done:'Ik heb het gesprek gevoerd'},
  groups:[['Waar en met wie',['Waar ben je meestal als dit speelt, en wie zijn erbij? Bijvoorbeeld: thuis aan tafel, alleen onderweg, op het werk met collega’s.','Wat hoort daar gewoon zo, zonder dat iemand het hardop zegt, en van wie heb je dat afgekeken? Bijvoorbeeld: je zet eerst koffie, je groet iedereen, je zegt niets tijdens het journaal.','Wat merk je in je lichaam als je ermee bezig bent, en waar merk je dat het eerst? Bijvoorbeeld: spanning in je schouders, rust in je buik, een glimlach.','Wat is het eerste wat je voelt of wilt als het weer speelt, nog voordat je erover nadenkt? Bijvoorbeeld: weg hier, nog een keer, even stil zijn.']],
      ['Waar je op let',['Waar gaat je aandacht vooral naartoe: naar hoe het precies moet en of het lukt, of naar het geheel en de mensen erbij?','Wat heb je hierin niet in de hand, en wat doet het met je als dat tegenzit? Bijvoorbeeld: het weer, andere mensen, je eigen lichaam, de tijd.','Wat maakt dat je er steeds weer naar teruggaat?','Hoe vertel je erover aan anderen, en wat laat je dan weg?']],
      ['Waar het vandaan komt',['Welke vaste momenten of gewoontes heb je eromheen gemaakt? Bijvoorbeeld: elke zaterdag, altijd dezelfde route, eerst even bidden.','Naar wie luister je hierin, en waarom juist naar hem of haar?','Hoe is het bij jou begonnen, en was het ergens een antwoord op? Bijvoorbeeld: na een verhuizing, omdat je rust zocht, omdat je vader het deed.','Wat hoop je dat het je geeft, en wat zou je missen als het wegviel?']]],
  mirror:{title:'Spiegel voor jezelf',lead:'Hieronder staan je eigen antwoorden, twee aan twee naast elkaar. Niemand duidt ze; jij kijkt er zelf naar. Lees elk paar en zie wat je opvalt.',
    pairs:[[[1,2],'Waar je bent en met wie, naast wat daar ongezegd bij hoort en van wie je dat hebt. Zegt het tweede iets wat het eerste niet zegt, of juist niets?'],[[4,12],'Wat je voelt of wilt vóór je nadenkt, naast wat je zou missen als het wegviel. Lijken die op elkaar?'],[[6,7],'Wat je niet in de hand hebt, naast wat je er steeds weer naartoe trekt. Hangen die samen?'],[[8],'Wat je weglaat als je erover vertelt. Voor wie laat je dat weg?']],
    empty:'(niet beantwoord)',ask:'Wat zie je nu je ze naast elkaar legt? Eén of twee zinnen is genoeg; „niets” mag ook.'},
  paperLead:'Alle vragen gaan over jouw onderwerp. Antwoord in je eigen woorden, kort mag. Past een vraag niet, sla hem over.',
  fbAi:{title:'Hoe ging het?',
    clear:'Begreep je wat er van je gevraagd werd?',clearOpts:['Ja','Grotendeels','Nee'],
    saw:'Liet het gesprek je iets zien over je onderwerp dat je nog niet zo had bekeken?',sawOpts:['Ja','Een beetje','Nee'],
    len:'Hoe was de lengte?',lenOpts:['Te lang','Goed','Te kort'],
    stuck:'Waar liep het vast, of waar werd het onduidelijk?',change:'Wat zou je veranderen?',
    transcript:'Wil je het hele gesprek meesturen? Plak het hier (mag leeg).',
    again:'Wil je vaker meedoen met een paar vragen?',develop:'Vind je het leuk om mee te helpen deze toepassing voor AI verder te ontwikkelen?',yn:['Ja','Nee']},
  fbPaper:{title:'Hoe was het?',
    aware:'Hielpen deze vragen je om bewuster te worden van hoe jij met je ervaring omgaat en waar die vandaan komt?',awareOpts:['Ja','Een beetje','Nee'],
    feel:'Hoe vond je het om deze vragen te beantwoorden?',
    len:'Hoe was de lengte?',lenOpts:['Te lang','Goed','Te kort'],
    learn:'Vind je het leuk om hier meer van te leren?',again:'Wil je vaker meedoen met een paar vragen?',yn:['Ja','Nee']},
  contact:{title:'Mag Arie je mailen?',text:'Arie doet onderzoek naar Het Frame en neemt graag contact op met wie betrokken wil zijn. Hij mailt je dan één keer met de vraag of en hoe je mee wilt doen. Niets verplicht.',ask:'Mag hij je daarover mailen?',yn:['Ja, graag','Nee, liever niet'],email:'Je e-mail',note:'Je blijft verder anoniem als je dat eerder koos; je adres wordt alleen hiervoor gebruikt.'},
  privacy:'Je antwoorden gaan alleen naar Arie Alberts en worden gebruikt om de methode te verbeteren.',
  subjectMail:'Test Het Frame: terugkoppeling via parasja.nl',
  prompt:(p)=>'Mijn onderwerp: \n\nDit is zelfonderzoek over iets uit mijn eigen leven, geen onderzoek van een leer of theorie. Gebruik de waarnemingskaart met de twaalf vragen, werk samen stap voor stap, stel per beurt hoogstens twee vragen, en eindig met een spiegel in gewone taal zonder koppen, niet met een plan of advies.\n\n'+p.replace('Onderzoek [onderwerp] met','Onderzoek mijn onderwerp met'),
  thanksTitle:'Dank je wel',
  thanksText:['Je antwoorden zijn verstuurd.','Ken je nog iemand die mee wil doen? Stuur dan deze link door: <a href="https://www.parasja.nl/frame/testen/">www.parasja.nl/frame/testen/</a>.','Wil je meer weten over de methode? Lees <a href="/nl/het-frame/">Het Frame</a> of de <a href="/frame/HET-FRAME-v6-0.pdf">volledige definitie (PDF)</a>.'],
  backToTest:'Terug naar de testpagina'},
 en:{route:'/frame/en/test/',other:'/frame/testen/',thanks:'/frame/en/test/thanks/',lang:'en',langLink:'Nederlands',
  title:'Help test The Frame | Arie Alberts',
  desc:'Help test The Frame by Arie Alberts: pick something from your own life, answer a few questions with or without AI and tell us how it went.',
  h1:'Help test The Frame',
  lead:['I am looking for people willing to try The Frame once on something from their own life. With your own AI, or without. You need to know nothing about the method and it takes half an hour.','I want to know whether The Frame does what I hope: that afterwards you see more clearly how you came by a conviction, a habit or a choice, and what it does to you. I cannot establish that myself; I know the method too well. I need people who step in blank.'],
  moreTitle:'What is The Frame? (read more)',
  more:['The Frame is a way of looking that I have worked out over the past years, first for Bible study and then more widely. Everything we do has a frame: a habit, a conviction, a way of working. Such a frame decides what you see and what you no longer see. Usually we do not know how we came by it.','The Frame wants to help you become aware of that. It asks four questions: where does it come from, where is it going, what do I myself want with it, and does it fit with the rest of my life? Behind that lies one distinction I keep meeting: am I receiving something, or grasping it?','You do not need to be a believer to take part. The method has a biblical root, but the test against Bible and confession comes only if you ask for it yourself. It is not about a grade or a verdict, but about looking honestly at something from your own life. Every response counts, also when it failed; especially then.'],
  start:'Take part',next:'Next',back:'Back',send:'Send',stepOf:(a,b)=>'Step '+a+' of '+b,
  need:'Please make a choice first.',needEmail:'Please fill in your e-mail, otherwise I cannot reach you.',
  s1:{title:'How do you want to take part?',lead:'Your answers are used to improve the method; that is what the test is for. You need not say who you are.',
      how:'Anonymously or with your name?',howOpts:['Anonymously','With my name'],name:'Your name',
      inform:'Keep me informed of the outcomes of the study.',email:'Your e-mail',emailNote:'Only needed if you want to be kept informed. Your address is used for nothing else.'},
  s2:{title:'With or without AI?',lead:'Both are fine. With an AI you have a conversation; without, you answer the same questions on paper.',
      opts:[['ai','With an AI','ChatGPT, Gemini or Claude asks you the questions. Works with a free account too.'],['paper','Without AI','You fill in the twelve questions here yourself. Nothing to install.']]},
  s3:{title:'Which AI do you use?',opts:[['chatgpt','ChatGPT'],['gemini','Gemini'],['claude','Claude'],['none','I do not have one yet']]},
  subjectTitle:'Pick a subject',
  subject:['Something from your own life that recurs: a habit, a hobby, something you keep doing or thinking, a conviction, something at work.','Not another person, and preferably not one single event. If it is an event after all (an accident, a conversation, a dismissal), take what you have been doing or thinking since; that is what the questions are about.'],
  subjectExamples:'Examples: water-skiing with the children, watching the news every evening, considering a new job, a course you want to take, the conversation after the church service.',
  subjectLabel:'Your subject, and why now?',
  ai:{title:'How to do it',
    steps:{chatgpt:['Download <a href="/frame/FRAME-METHOD-EN.txt" download>FRAME-METHOD-EN.txt</a> (it goes to your Downloads folder).','Go to <a href="https://chatgpt.com" target="_blank" rel="noopener">chatgpt.com</a> and start a new chat.','Click the plus (+) in the text box and add the file.','Paste the starter text below into the text box, add your subject and send.'],
      gemini:['Open <a href="'+GEMINI_SKILL+'" target="_blank" rel="noopener">the skill het-frame</a> and add it (a free Google account is enough; the conversation follows your language).','Start a new chat in Gemini.','Paste the starter text below, add your subject and send.','Skill not working? Download <a href="/frame/FRAME-METHOD-EN.txt" download>FRAME-METHOD-EN.txt</a>, add it with the plus (+) and paste the starter text.'],
      claude:['Download <a href="/frame/FRAME-METHOD-EN.txt" download>FRAME-METHOD-EN.txt</a> (it goes to your Downloads folder).','Go to <a href="https://claude.ai" target="_blank" rel="noopener">claude.ai</a> and start a new chat.','Click the plus (+) in the text box and add the file.','Paste the starter text below into the text box, add your subject and send.'],
      none:['Do you have a Google account (Gmail)? Go to <a href="https://gemini.google.com" target="_blank" rel="noopener">gemini.google.com</a>; you are already signed in. Otherwise create a free account at <a href="https://chatgpt.com" target="_blank" rel="noopener">chatgpt.com</a> or <a href="https://claude.ai" target="_blank" rel="noopener">claude.ai</a>.','Download <a href="/frame/FRAME-METHOD-EN.txt" download>FRAME-METHOD-EN.txt</a>.','Start a new chat, click the plus (+) and add the file.','Paste the starter text below, add your subject and send.','The AI answer at the top of Google or Bing is not suitable; it cannot read the file.']},
    promptTitle:'The starter text',promptLead:'Put your subject after the colon in the first line.',fileWarn:'Do not forget the file. First the plus (+) and add FRAME-METHOD-EN.txt, then paste this text. Without the file the AI asks for it and nothing else happens.',copy:'Copy the text',copied:'Copied',
    expectTitle:'What to expect',
    expect:['The AI starts with a short explanation and asks whether you want to work together step by step or get everything at once. Choose together, step by step; that is what the test is about.','Then the AI asks for your own observation: what the occasion was, what struck you, what you think of it yourself. Answer in your own words. Skipping is fine.','At the end you get a mirror in plain words and a few other angles. Feel free to ask further.','It does not have to go perfectly. If it gets stuck or strange, that is exactly what is useful to hear.'],
    done:'I have had the conversation'},
  groups:[['Where and with whom',['Where are you usually when this is at play, and who is there? For example: at home at the table, alone on the road, at work with colleagues.','What simply belongs there, without anyone saying it aloud, and from whom did you pick that up? For example: you make coffee first, you greet everyone, nobody talks during the news.','What do you notice in your body when you are at it, and where do you notice it first? For example: tension in your shoulders, calm in your stomach, a smile.','What is the first thing you feel or want when it comes up again, before you think about it? For example: get out of here, once more, be quiet for a moment.']],
      ['What you attend to',['Where does your attention mainly go: to how it should be done and whether it works, or to the whole and the people there?','What is beyond your control in this, and what does it do to you when it goes against you? For example: the weather, other people, your own body, time.','What makes you go back to it again and again?','How do you tell others about it, and what do you leave out?']],
      ['Where it comes from',['Which fixed moments or habits have you built around it? For example: every Saturday, always the same route, a prayer first.','Whom do you listen to in this, and why that person?','How did it start for you, and was it an answer to something? For example: after a move, because you sought rest, because your father did it.','What do you hope it gives you, and what would you miss if it fell away?']]],
  mirror:{title:'A mirror for yourself',lead:'Below are your own answers, two by two side by side. Nobody interprets them; you look at them yourself. Read each pair and see what strikes you.',
    pairs:[[[1,2],'Where you are and with whom, next to what belongs there unsaid and from whom you have it. Does the second say something the first does not, or nothing at all?'],[[4,12],'What you feel or want before you think, next to what you would miss if it fell away. Do they resemble each other?'],[[6,7],'What is beyond your control, next to what draws you back. Are they connected?'],[[8],'What you leave out when you tell about it. For whom do you leave that out?']],
    empty:'(not answered)',ask:'What do you see now that you lay them side by side? One or two sentences is enough; “nothing” is fine too.'},
  paperLead:'All questions are about your subject. Answer in your own words, briefly if you like. If a question does not fit, skip it.',
  fbAi:{title:'How did it go?',
    clear:'Did you understand what was asked of you?',clearOpts:['Yes','Mostly','No'],
    saw:'Did the conversation show you something about your subject you had not looked at that way before?',sawOpts:['Yes','A little','No'],
    len:'How was the length?',lenOpts:['Too long','Fine','Too short'],
    stuck:'Where did it get stuck, or where did it become unclear?',change:'What would you change?',
    transcript:'Would you like to send the whole conversation? Paste it here (may stay empty).',
    again:'Would you like to take part more often with a few questions?',develop:'Would you like to help develop this application for AI further?',yn:['Yes','No']},
  fbPaper:{title:'How was it?',
    aware:'Did these questions help you become more aware of how you deal with your experience and where it comes from?',awareOpts:['Yes','A little','No'],
    feel:'How did you find answering these questions?',
    len:'How was the length?',lenOpts:['Too long','Fine','Too short'],
    learn:'Would you like to learn more about this?',again:'Would you like to take part more often with a few questions?',yn:['Yes','No']},
  contact:{title:'May Arie e-mail you?',text:'Arie is researching The Frame and likes to get in touch with people who want to be involved. He will e-mail you once to ask whether and how you want to take part. Nothing is required.',ask:'May he e-mail you about that?',yn:['Yes, please','No, rather not'],email:'Your e-mail',note:'You otherwise stay anonymous if you chose that earlier; your address is used only for this.'},
  privacy:'Your answers go only to Arie Alberts and are used to improve the method.',
  subjectMail:'Test The Frame: feedback via parasja.nl',
  prompt:(p)=>'My subject: \n\nThis is self-examination of something from my own life, not an examination of a doctrine or theory. Use the observation card with the twelve questions, work together step by step, ask at most two questions per turn, and end with a mirror in plain words without headings, not with a plan or advice.\n\n'+p.replace('Examine [subject] with','Examine my subject with'),
  thanksTitle:'Thank you',
  thanksText:['Your answers have been sent.','Do you know someone else who would like to take part? Pass on this link: <a href="https://www.parasja.nl/frame/en/test/">www.parasja.nl/frame/en/test/</a>.','Want to know more about the method? Read <a href="/en/the-frame/">The Frame</a> or the <a href="/frame/HET-FRAME-v6-0.pdf">full definition (PDF, Dutch)</a>.'],
  backToTest:'Back to the test page'}};

const CSS=':root{--paper:#f8f4ef;--white:#fffdfa;--ink:#261d16;--muted:#615248;--border:#ded1c6;--accent:#954c28;--accent-dark:#6c2c0e;--hl:#eee5da;--ring:#e9d3c5}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:18px/1.65 "Work Sans",Arial,sans-serif}main{max-width:720px;margin:auto;padding:24px 20px 60px}nav a{margin-right:16px;font-size:15px;white-space:nowrap;display:inline-block}a{color:var(--accent-dark)}h1,h2,h3{font-family:"Source Serif 4",Georgia,serif;line-height:1.2}h1{font-size:clamp(32px,5vw,46px);margin:22px 0 14px}h2{font-size:26px;margin:0 0 12px}h3{font-size:21px;margin:22px 0 6px}p{margin:0 0 14px}.lead{font:400 20px/1.55 "Source Serif 4",Georgia,serif}.screen{background:var(--white);border:1px solid var(--border);border-radius:8px;padding:24px 24px 20px;margin:16px 0}.js .screen{display:none}.js .screen.active{display:block}.progress{color:var(--muted);font-size:15px;margin:0 0 10px}.choices{display:grid;gap:12px;margin:14px 0 6px}.choices button{display:block;width:100%;text-align:left;background:var(--white);border:2px solid var(--accent);border-radius:8px;padding:16px 18px;font:600 19px/1.3 Arial,sans-serif;color:var(--accent-dark);cursor:pointer;margin:0}.choices button small{display:block;font-weight:400;font-size:16px;color:var(--muted);margin-top:4px}.choices button:hover{background:var(--hl)}ol,ul{padding-left:22px;margin:0 0 14px}li{margin:0 0 8px}textarea.prompt{width:100%;min-height:220px;font:15px/1.5 ui-monospace,Consolas,monospace;padding:12px;border:1px solid var(--border);border-radius:4px;background:var(--hl);color:var(--ink)}.btns{display:flex;gap:12px;justify-content:space-between;margin-top:18px;flex-wrap:wrap}button.primary,button.secondary{font:600 18px Arial,sans-serif;border-radius:6px;padding:12px 22px;cursor:pointer;border:0}button.primary{background:var(--accent);color:#fff}button.primary:hover{background:var(--accent-dark)}button.secondary{background:transparent;color:var(--accent-dark);border:2px solid var(--border)}button.copybtn{font:600 16px Arial,sans-serif;background:var(--accent);color:#fff;border:0;border-radius:6px;padding:9px 16px;cursor:pointer;margin:8px 0 0}fieldset{border:0;padding:0;margin:0 0 18px}legend,label.block{font-weight:600;display:block;margin:0 0 6px}.opt{display:block;margin:6px 0;font-weight:400}.opt input{width:22px;height:22px;vertical-align:middle;margin-right:10px}input[type=text],input[type=email],textarea.field{width:100%;font:17px Arial,sans-serif;padding:10px;border:1px solid var(--border);border-radius:4px;background:var(--white);color:var(--ink);margin-bottom:16px}textarea.field{min-height:96px}.small{color:var(--muted);font-size:15px}.pair{border-top:1px solid var(--border);padding:10px 0 4px}.pair .q{font-weight:600;margin-top:6px}.pair .ans{white-space:pre-wrap;background:var(--hl);border-radius:4px;padding:8px 10px;margin:4px 0 8px}.err{color:#a1341c;font-weight:600;margin:8px 0 0;display:none}details{margin:0 0 14px}summary{cursor:pointer;color:var(--accent-dark);font-weight:600}footer{color:var(--muted);font-size:14px;border-top:1px solid var(--border);margin-top:40px;padding-top:16px}@media(max-width:600px){body{font-size:17px}.screen{padding:18px 16px}}@media(prefers-color-scheme:dark){:root{--paper:#151e22;--white:#1d282d;--ink:#e8eeee;--muted:#a9b6b9;--border:#33444a;--accent:#b8643a;--accent-dark:#f0b896;--hl:#24333a;--ring:#4a3a30}.err{color:#f0a08a}}';

function head(t,site,route,title,desc,noindex){
  const nl=TEST.nl.route,en=TEST.en.route;
  return '<!doctype html><html lang="'+t.lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+'</title><meta name="description" content="'+desc+'">'+(noindex?'<meta name="robots" content="noindex">':'<link rel="canonical" href="'+site+route+'"><link rel="alternate" hreflang="nl" href="'+site+nl+'"><link rel="alternate" hreflang="en" href="'+site+en+'"><link rel="alternate" hreflang="x-default" href="'+site+nl+'">')+'<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><style>'+CSS+'</style>'+(noindex?'':'<script>document.documentElement.className="js"</script>')+'</head><body><main>'
  +'<nav aria-label="'+(t.lang==='nl'?'Navigatie':'Navigation')+'"><a href="/">Parasja.nl</a><a href="'+(t.lang==='nl'?'/nl/het-frame/':'/en/the-frame/')+'">'+(t.lang==='nl'?'Over Het Frame':'About The Frame')+'</a><a href="'+(t.lang==='nl'?'/frame/installeren/':'/frame/en/install/')+'">'+(t.lang==='nl'?'Installeren':'Install')+'</a><a href="'+t.other+'">'+t.langLink+'</a></nav>';
}
const foot=(t)=>'<footer>Het Frame · Arie Alberts · <a href="/frame/HET-FRAME-v6-0.pdf">'+(t.lang==='nl'?'Definitie v6.0':'Definition v6.0')+'</a></footer></main></body></html>';

export function testPage(lang,site,esc,starter){
  const t=TEST[lang],ai=t.ai;
  const radios=(name,label,opts,req)=>'<fieldset'+(req?' data-req="1"':'')+'><legend>'+esc(label)+'</legend>'+opts.map(o=>'<label class="opt"><input type="radio" name="'+name+'" value="'+esc(o)+'">'+esc(o)+'</label>').join('')+'</fieldset>';
  const yn=(name,label,opts)=>'<fieldset data-req="1"><legend>'+esc(label)+'</legend>'+opts.map((o,i)=>'<label class="opt"><input type="radio" name="'+name+'" value="'+esc(o)+'"'+(i===0?' data-contact="1"':'')+'>'+esc(o)+'</label>').join('')+'</fieldset>';
  const area=(name,label)=>'<label class="block" for="'+name+'">'+esc(label)+'</label><textarea class="field" id="'+name+'" name="'+name+'"></textarea>';
  const screen=(id,inner,o={})=>'<section class="screen" id="'+id+'">'+inner+'<p class="err" data-err></p><div class="btns">'
    +(o.noback?'<span></span>':'<button type="button" class="secondary" data-back>'+esc(t.back)+'</button>')
    +(o.submit?'<button type="submit" class="primary">'+esc(t.send)+'</button>':o.next?'<button type="button" class="primary" data-go="'+o.next+'">'+esc(o.label||t.next)+'</button>':'')+'</div></section>';
  const bigChoice=(field,opts,targets)=>'<div class="choices">'+opts.map(([v,l,d],i)=>'<button type="button" data-choose="'+field+'" data-value="'+v+'" data-go="'+targets[i]+'">'+esc(l)+(d?'<small>'+esc(d)+'</small>':'')+'</button>').join('')+'</div>';
  const P='<p class="progress" data-step></p>';
  let qn=0;
  const paperScreens=t.groups.map(([g,qs],gi)=>screen('p'+(gi+1),P+'<h2>'+esc(g)+'</h2>'+(gi===0?'<p class="small">'+esc(t.paperLead)+'</p>':'')+qs.map(x=>{qn++;return area('q'+qn,qn+'. '+x)}).join(''),{next:gi<2?'p'+(gi+2):'mirror'})).join('');
  const m=t.mirror,allQ=t.groups.flatMap(g=>g[1]);const mirrorScreen=screen('mirror',P+'<h2>'+esc(m.title)+'</h2><p>'+esc(m.lead)+'</p>'+m.pairs.map(([qs,txt])=>'<div class="pair">'+qs.map(n=>'<div class="q">'+n+'. '+esc(allQ[n-1].split(/ (?:Bijvoorbeeld|For example):/)[0])+'</div><div class="ans" data-mirror="'+n+'"></div>').join('')+'<p class="small">'+esc(txt)+'</p></div>').join('')+'<label class="block" for="mirror_note">'+esc(m.ask)+'</label><textarea class="field" id="mirror_note" name="mirror_note"></textarea>',{next:'fbpaper'});
  return head(t,site,t.route,esc(t.title),esc(t.desc),false)
  +'<h1>'+esc(t.h1)+'</h1>'
  +'<form action="https://api.web3forms.com/submit" method="POST" id="f" novalidate>'
  +'<input type="hidden" name="access_key" value="'+WEB3FORMS_KEY+'"><input type="hidden" name="subject" value="'+esc(t.subjectMail)+'"><input type="hidden" name="from_name" value="Parasja.nl Frame-test"><input type="hidden" name="redirect" value="'+site+t.thanks+'"><input type="hidden" name="page" value="'+site+t.route+'"><input type="hidden" name="package_version" value="'+esc(starter.match(/(\d+\.\d+)\)/)?.[1]||'')+'"><input type="hidden" name="route" id="route" value=""><input type="hidden" name="ai" id="ai" value=""><input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">'
  +screen('welcome',t.lead.map(x=>'<p class="lead">'+esc(x)+'</p>').join('')+'<details><summary>'+esc(t.moreTitle)+'</summary>'+t.more.map(x=>'<p>'+esc(x)+'</p>').join('')+'</details>',{noback:true,next:'who',label:t.start})
  +screen('who',P+'<h2>'+esc(t.s1.title)+'</h2><p>'+esc(t.s1.lead)+'</p>'
    +'<fieldset data-req="1"><legend>'+esc(t.s1.how)+'</legend>'+t.s1.howOpts.map((o,i)=>'<label class="opt"><input type="radio" name="how" value="'+esc(o)+'"'+(i===1?' data-name="1"':'')+'>'+esc(o)+'</label>').join('')+'</fieldset>'
    +'<div id="namebox"><label class="block" for="name">'+esc(t.s1.name)+'</label><input type="text" id="name" name="name"></div>'
    +'<fieldset><label class="opt"><input type="checkbox" name="wants_results" value="ja" class="needs-email">'+esc(t.s1.inform)+'</label></fieldset>'
    +'<div id="emailbox"><label class="block" for="email">'+esc(t.s1.email)+'</label><input type="email" id="email" name="email" class="email-field"><p class="small">'+esc(t.s1.emailNote)+'</p></div>',{next:'mode'})
  +screen('mode',P+'<h2>'+esc(t.s2.title)+'</h2><p>'+esc(t.s2.lead)+'</p>'+bigChoice('route',t.s2.opts,['which','subject']))
  +screen('which',P+'<h2>'+esc(t.s3.title)+'</h2>'+bigChoice('ai',t.s3.opts,['howto','howto','howto','howto']))
  +screen('howto',P+'<h2>'+esc(ai.title)+'</h2>'+Object.entries(ai.steps).map(([k,steps])=>'<ol data-ai="'+k+'">'+steps.map(x=>'<li>'+x+'</li>').join('')+'</ol>').join('')
    +'<h3>'+esc(ai.promptTitle)+'</h3><p><strong>'+esc(ai.fileWarn)+'</strong></p><p class="small">'+esc(ai.promptLead)+'</p><textarea class="prompt" id="starter" readonly>'+esc(t.prompt(starter))+'</textarea><button type="button" class="copybtn" data-for="starter" hidden>'+esc(ai.copy)+'</button>'
    +'<h3>'+esc(ai.expectTitle)+'</h3><ul>'+ai.expect.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>',{next:'fbai',label:ai.done})
  +screen('fbai',P+'<h2>'+esc(t.fbAi.title)+'</h2>'+radios('clear',t.fbAi.clear,t.fbAi.clearOpts,true)+radios('saw',t.fbAi.saw,t.fbAi.sawOpts,true)+radios('length',t.fbAi.len,t.fbAi.lenOpts)
    +area('stuck',t.fbAi.stuck)+area('change',t.fbAi.change)+area('transcript',t.fbAi.transcript)
    +yn('again',t.fbAi.again,t.fbAi.yn)+yn('develop',t.fbAi.develop,t.fbAi.yn),{next:'contact'})
  +screen('subject',P+'<h2>'+esc(t.subjectTitle)+'</h2>'+t.subject.map(x=>'<p>'+esc(x)+'</p>').join('')+'<p class="small">'+esc(t.subjectExamples)+'</p>'
    +'<label class="block" for="onderwerp">'+esc(t.subjectLabel)+'</label><textarea class="field" id="onderwerp" name="onderwerp" data-req="1"></textarea>',{next:'p1'})
  +paperScreens+mirrorScreen
  +screen('fbpaper',P+'<h2>'+esc(t.fbPaper.title)+'</h2>'+radios('aware',t.fbPaper.aware,t.fbPaper.awareOpts,true)+area('feel',t.fbPaper.feel)+radios('length_paper',t.fbPaper.len,t.fbPaper.lenOpts)
    +yn('learn',t.fbPaper.learn,t.fbPaper.yn)+yn('again_paper',t.fbPaper.again,t.fbPaper.yn),{next:'contact'})
  +screen('contact',P+'<h2>'+esc(t.contact.title)+'</h2><p>'+esc(t.contact.text)+'</p>'
    +'<fieldset data-req="1"><legend>'+esc(t.contact.ask)+'</legend>'+t.contact.yn.map((o,i)=>'<label class="opt"><input type="radio" name="may_contact" value="'+esc(o)+'"'+(i===0?' class="needs-email2"':'')+'>'+esc(o)+'</label>').join('')+'</fieldset>'
    +'<div id="emailbox2"><label class="block" for="email2">'+esc(t.contact.email)+'</label><input type="email" id="email2" name="contact_email" class="email-field"><p class="small">'+esc(t.contact.note)+'</p></div>'
    +'<p class="small">'+esc(t.privacy)+'</p>',{submit:true})
  +'</form><script>'+script(t)+'</script>'+foot(t);
}

const script=(t)=>`(function(){
var f=document.getElementById('f'),js=document.documentElement.classList.contains('js'),hist=[],cur=null;
var NEED=${JSON.stringify(t.need)},NEED_EMAIL=${JSON.stringify(t.needEmail)},COPY=${JSON.stringify(t.ai.copy)},COPIED=${JSON.stringify(t.ai.copied)};
function $(id){return document.getElementById(id)}
function stepOf(a,b){return (${t.stepOf.toString()})(a,b)}
function anyChecked(sel){return [].some.call(f.querySelectorAll(sel),function(x){return x.checked})}
function show(id,push){var s=$(id);if(!s)return;if(cur&&push!==false)hist.push(cur.id);
  f.querySelectorAll('.screen').forEach(function(x){x.classList.toggle('active',x===s)});cur=s;
  var order=$('route').value==='paper'?['who','mode','subject','p1','p2','p3','mirror','fbpaper','contact']:['who','mode','which','howto','fbai','contact'];
  var p=s.querySelector('[data-step]');if(p){var i=order.indexOf(id);p.textContent=i>=0?stepOf(i+1,order.length):''}
  if(id==='mirror'){s.querySelectorAll('[data-mirror]').forEach(function(d){var v=($('q'+d.getAttribute('data-mirror'))||{}).value||'';d.textContent=v.trim()||${JSON.stringify(t.mirror.empty)}})}
  if(id==='howto'){var a=$('ai').value;f.querySelectorAll('[data-ai]').forEach(function(o){o.hidden=o.getAttribute('data-ai')!==a})}
  window.scrollTo({top:Math.max(0,s.getBoundingClientRect().top+window.scrollY-16),behavior:'smooth'});}
function err(s,m){var e=s.querySelector('[data-err]');e.textContent=m;e.style.display='block';setTimeout(function(){e.style.display='none'},4000)}
function valid(s){var ok=true;s.querySelectorAll('[data-req]').forEach(function(q){if(q.tagName==='TEXTAREA'){if(!q.value.trim())ok=false}else if(!q.querySelector('input:checked'))ok=false});
  if(!ok){err(s,NEED);return false}
  var e=s.querySelector('.email-field');if(e&&e.offsetParent!==null&&!/.+@.+\\..+/.test(e.value)){err(s,NEED_EMAIL);e.focus();return false}return true}
function wantsContact(){return anyChecked('[data-contact]')}
f.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-back')){ev.preventDefault();var p=hist.pop();if(p)show(p,false);return}
  if(b.hasAttribute('data-choose')){ev.preventDefault();$(b.getAttribute('data-choose')).value=b.getAttribute('data-value');show(b.getAttribute('data-go'));return}
  if(b.hasAttribute('data-go')){ev.preventDefault();if(!valid(cur))return;var to=b.getAttribute('data-go');
    if(to==='contact'&&!wantsContact()){if($('email').value&&!$('email2').value)$('email2').value=$('email').value;f.submit();return}
    show(to);return}
  if(b.classList.contains('copybtn')){ev.preventDefault();var ta=$(b.getAttribute('data-for'));ta.select();
    var done=function(){b.textContent=COPIED;setTimeout(function(){b.textContent=COPY},2500)};
    if(navigator.clipboard)navigator.clipboard.writeText(ta.value).then(done,function(){document.execCommand('copy');done()});else{document.execCommand('copy');done()}}
});
f.addEventListener('change',function(){$('namebox').hidden=!anyChecked('[data-name]');$('emailbox').hidden=!anyChecked('.needs-email');
  var c=anyChecked('.needs-email2');$('emailbox2').hidden=!c;if(c&&!$('email2').value&&$('email').value)$('email2').value=$('email').value;});
f.addEventListener('submit',function(ev){if(js&&cur&&!valid(cur))ev.preventDefault()});
f.querySelectorAll('.copybtn').forEach(function(b){b.hidden=false});
if(js){['namebox','emailbox','emailbox2'].forEach(function(i){$(i).hidden=true});show('welcome',false)}
})();`;

export function thanksPage(lang,site,esc){
  const t=TEST[lang];
  return head(t,site,t.thanks,esc(t.thanksTitle)+' | Het Frame',esc(t.thanksText[0]),true)
  +'<h1>'+esc(t.thanksTitle)+'</h1>'+t.thanksText.map(x=>'<p class="lead">'+x+'</p>').join('')+'<p><a href="'+t.route+'">'+esc(t.backToTest)+'</a></p>'+foot(t);
}
