# Zelf de parasja lezen — Read the Parashah Yourself

Een interactief digitaal hulpmiddel voor zelfstandige, gestructureerde en corrigeerbare studie van de wekelijkse Toralezing (parasja), gebaseerd op de **Frame-methode van Arie Alberts**.

> *“De tekst is een land. Iedere uitleg is een kaart. Een goede kaart helpt ons het land zien, maar zij mag het land nooit verzinnen.”*

---

## 📖 Over het Project

**Zelf de parasja lezen** ondersteunt lezers om de Hebreeuwse Bijbeltekst (Tora en Tanach) in haar eigen opbouw, context en structuur te onderzoeken voordat secundaire verklaringsmodellen of dogma's worden toegepast. 

Het project biedt een interactief digitaal werkblad met 11 stappen, de volledige online handleiding (18 hoofdstukken), een meertalige Bijbellezer met Hebreeuwse/Griekse grondtekst en TBESH/TBESG lexicon, contactmogelijkheden en een browser-gebaseerd CMS dashboard.

---

## ✨ Belangrijkste Functionaliteiten

- 📜 **Alle 54 Parasjot**: Selecteer elke wekelijkse lezing uit Genesis, Exodus, Leviticus, Numeri en Deuteronomium.
- 🌍 **Strikte Taalisolatie (NL / EN)**:
  - `/nl/`: 100% Nederlands met Statenvertaling (SV) en DutSVV in STEP Bible.
  - `/en/`: 100% English with King James Version (KJV) and KJV in STEP Bible.
  - Geen taallek: ontbrekende vertalingen tonen duidelijke taalspecifieke meldingen in plaats van mixed-language fallbacks.
  - Taalwisseling behoudt zoekparameters en vertaalt URL-hashes (`#werkblad` ↔ `#worksheet`, `#methode` ↔ `#method`).
- 🔤 **TBESH & TBESG Grondtekst & Lexicon**:
  - Geïntegreerde grondtekst-popover met `HEB · TBESH` (Hebreeuws/Aramees) en `GRK · TBESG` (Grieks) badges.
  - Hebreeuwse lemmata in RTL-schrift, fonetische transliteraties, Strong's nummers, kernglossen en vertaalaanwijzingen (`kjv_def`).
  - Directe STEP Bible diep-links per grondwoord (`q=strong=H...` / `q=strong=G...`).
- 🛠️ **Beheermodule / Decap CMS (`/admin/`)**:
  - Visuele browser-gebaseerde beheermodule op `/admin/`.
  - Bestanden in `content/parasjot/*.md` worden ook automatisch verwerkt door `scripts/build-passages-index.mjs` en GitHub Actions pipeline.
- ✍️ **11-Stappen Werkblad**: Voortgangsindicator, notitievelden per stap en vinkjes voor voltooide stappen.
- 💾 **JSON Backup & Restore**: Exporteer al je gemaakte aantekeningen naar een `.json` bestand en laad ze eenvoudig weer in op elk gewenst apparaat.
- 📚 **Volledige Online Handleiding**: 18 verdiepende hoofdstukken, bronnen, voorbeelden en een Hebreeuwse woordenlijst.

---

## 🛠️ Technologieën

- **Frontend**: [React.js](https://react.dev/) (React 19) + [Vite](https://vitejs.dev/)
- **Pictogrammen**: [Lucide React](https://lucide.dev/)
- **CMS & Content**: Decap CMS + Markdown / YAML via `js-yaml`
- **Lexicon Datasets**: OpenScriptures / STEPBible datasets `TBESH` & `TBESG` (CC BY 4.0)
- **Deployment & CI/CD**: GitHub Pages + GitHub Actions (`.github/workflows/deploy.yml` & `content-pipeline.yml`)

---

## 🚀 Aan de slag

### Vereisten
- [Node.js](https://nodejs.org/) (versie 18 of hoger)
- `npm`

### Installatie

```bash
# Clone de repository
git clone https://github.com/ArieAlberts/bijbelstudie.git
cd bijbelstudie

# Installeer de afhankelijkheden
npm install
```

### Ontwikkeling & Server starten

```bash
# Start de lokale ontwikkelserver
npm run dev
```

Open vervolgens `http://localhost:3000` in je browser.

### Productie Build

```bash
# Bouw de geoptimaliseerde productieversie
npm run build
```

---

## 📄 Licentie & Bronvermelding

Dit project is gepubliceerd onder de MIT Licentie. Lexicongrondwoorden en gegevens van STEPBible / OpenScriptures zijn verwerkt onder de Creative Commons Attribution 4.0 International (CC BY 4.0) licentie.

## AI-vindbaarheid en Het Frame

- De **gepubliceerde handleiding** (`content/handleiding/handleiding.md`) blijft de inhoudelijke bron voor de methode; scheid deze van de v5-onderzoeksdocumenten die nog in review kunnen zijn.
- `npm run build:frame` genereert `/nl/het-frame/`, `/en/the-frame/` en zes geïllustreerde Nederlandstalige voorbeeldstudies uit `content/frame/voorbeeldstudies.json`. Deze voorbeelden zijn redactioneel en geen vastgestelde lezing van de auteur.
- De normale `npm run build` en `npm run build:seo` nemen de Frame-pagina's op vóórdat de definitieve sitemap, `robots.txt` en `llms.txt` worden aangemaakt.
- `robots.txt` staat `OAI-SearchBot` en `ChatGPT-User` expliciet toe. Dit verandert niets aan eventuele hosting- of firewallregels. `GPTBot` (training) is een andere crawler en wordt sinds overdrachtspakket 1.1 expliciet toegestaan, evenals ClaudeBot, Claude-SearchBot en Google-Extended. Een allow-regel garandeert geen toegang, indexering of training.
- Het bestaande `scripts/indexnow.mjs` meldt na succesvolle GitHub Pages-deploy de sitemap-URL's bij de IndexNow-deelnemers aan, **niet** rechtstreeks bij ChatGPT. Controleer dat de verificatiesleutel `public/e0995e195501bfb5d3b5908638a230f0.txt` op de live host bereikbaar is.
- Bing Webmaster Tools moet afzonderlijk door de site-eigenaar worden verbonden. Sitemaps, IndexNow en `llms.txt` garanderen geen crawling, indexering, rankings of vermelding door AI-systemen.


### Overdrachtspakket Het Frame (1.1, 19 december 2026)

Gebruik de [Nederlandse handleiding v2.0](https://www.parasja.nl/nl/handleiding.html) als normatieve bron. De overdrachtsteksten zijn redactionele afleidingen, geen nieuwe officiële methodiekversie. [Protocol NL](public/frame/FRAME-METHODE.md) · [Protocol EN](public/frame/FRAME-METHOD-EN.md) · [JSON](public/frame/FRAME-METHODE.json) · [Werkblad](public/frame/FRAME-WERKBLAD.md). PDF's worden tijdens de productiebouw gegenereerd onder /frame/; de bronbestanden zijn rechtstreeks beschikbaar in deze repository. De live-controle rapporteert HTTP-status, redirects en contenttypes voor de normale client en gesimuleerde bot-user-agents; dit bewijst geen daadwerkelijke bottoegang of indexering.


**Gebruik zonder installatie:** [volledig protocol NL (HTML)](https://www.parasja.nl/frame/) · [English HTML](https://www.parasja.nl/frame/en/) · [TXT NL](https://www.parasja.nl/frame/FRAME-METHODE.txt) · [TXT EN](https://www.parasja.nl/frame/FRAME-METHOD-EN.txt). De Markdown- en TXT-versie zijn zelfstandig. Voeg een bestand toe aan een nieuw AI-gesprek of aan de kennisbestanden van een eigen AI-assistent. Zie [onafhankelijke uitvoeringstest](public/frame/FRAME-TEST.md) om vindbaarheid, toegang en uitvoering afzonderlijk te meten. De live-controle test ook HTML, TXT en de publieke raw-GitHub-bron en vergelijkt die met de versie in de repository. Gesimuleerde botnamen zijn geen bewijs dat de echte bots de pagina hebben bezocht.

### Herbruikbare AI-skill / Reusable AI skill

De skill bevat uitsluitend tekstinstructies, geen uitvoerbare code of externe afhankelijkheden. Gebruik de Nederlandse [SKILL.md](public/frame/skills/het-frame/SKILL.md) of de Engelse [SKILL.md](public/frame/skills/the-frame/SKILL.md). De websitebuild maakt [NL ZIP](https://www.parasja.nl/frame/het-frame-skill.zip) en [EN ZIP](https://www.parasja.nl/frame/the-frame-skill.zip) in het Agent Skills-formaat. Platforms die dit formaat ondersteunen kunnen de ZIP of skillmap importeren; andere modellen kunnen het volledige Markdown- of TXT-protocol als instructie of kennisbestand gebruiken. Voor Gemini: maak een Gem en voeg het protocol als kennisbestand toe; voor ChatGPT: gebruik het protocol in een gesprek, project of eigen GPT indien beschikbaar. Geen universele installatieclaim: de mogelijkheden verschillen per platform. De build weigert verouderde skilltekst als die afwijkt van het corresponderende protocol.
