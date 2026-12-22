import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const passagesFile = path.join(rootDir, 'data', 'passages.json');
const outputDir = path.join(rootDir, 'public', 'data', 'bible');
const cacheFile = path.join(rootDir, 'scripts', 'authentic-bible-cache.json');
// Supplemental per-parashah caches: every scripts/*-bible-cache.json except the main one.
// Legacy files keep their historical load order; new ones (e.g. vayera) load alphabetically after them.
const legacySupplementalOrder = ['haazinu', 'bereshit', 'noach', 'lech-lecha'];
const scriptsDir = path.join(rootDir, 'scripts');
const supplementalCacheFiles = fs.readdirSync(scriptsDir)
  .filter((f) => f.endsWith('-bible-cache.json') && f !== 'authentic-bible-cache.json')
  .sort((a, b) => {
    const ia = legacySupplementalOrder.indexOf(a.replace('-bible-cache.json', ''));
    const ib = legacySupplementalOrder.indexOf(b.replace('-bible-cache.json', ''));
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.localeCompare(b);
  })
  .map((f) => path.join(scriptsDir, f));
const lexiconCacheFile = path.join(rootDir, 'scripts', 'full-lexicon-cache.json');

const BOOK_MAP = {
  Gen: { osis: 'Gen', nl: 'Genesis', en: 'Genesis', testament: 'OT' },
  Exod: { osis: 'Exod', nl: 'Exodus', en: 'Exodus', testament: 'OT' },
  Lev: { osis: 'Lev', nl: 'Leviticus', en: 'Leviticus', testament: 'OT' },
  Num: { osis: 'Num', nl: 'Numeri', en: 'Numbers', testament: 'OT' },
  Deut: { osis: 'Deut', nl: 'Deuteronomium', en: 'Deuteronomy', testament: 'OT' },
  Judg: { osis: 'Judg', nl: 'Richteren', en: 'Judges', testament: 'OT' },
  '1Sam': { osis: '1Sam', nl: '1 Samuël', en: '1 Samuel', testament: 'OT' },
  '2Sam': { osis: '2Sam', nl: '2 Samuël', en: '2 Samuel', testament: 'OT' },
  '1Kgs': { osis: '1Kgs', nl: '1 Koningen', en: '1 Kings', testament: 'OT' },
  '2Kgs': { osis: '2Kgs', nl: '2 Koningen', en: '2 Kings', testament: 'OT' },
  Isa: { osis: 'Isa', nl: 'Jesaja', en: 'Isaiah', testament: 'OT' },
  Jer: { osis: 'Jer', nl: 'Jeremia', en: 'Jeremiah', testament: 'OT' },
  Ezek: { osis: 'Ezek', nl: 'Ezechiël', en: 'Ezekiel', testament: 'OT' },
  Hos: { osis: 'Hos', nl: 'Hosea', en: 'Hosea', testament: 'OT' },
  Obad: { osis: 'Obad', nl: 'Obadja', en: 'Obadiah', testament: 'OT' },
  Zech: { osis: 'Zech', nl: 'Zacharia', en: 'Zechariah', testament: 'OT' },
  Joel: { osis: 'Joel', nl: 'Joël', en: 'Joel', testament: 'OT' },
  Zech: { osis: 'Zech', nl: 'Zacharia', en: 'Zechariah', testament: 'OT' },
  Mal: { osis: 'Mal', nl: 'Maleachi', en: 'Malachi', testament: 'OT' },
  Matt: { osis: 'Matt', nl: 'Mattheüs', en: 'Matthew', testament: 'NT' },
  Mark: { osis: 'Mark', nl: 'Markus', en: 'Mark', testament: 'NT' },
  Luke: { osis: 'Luke', nl: 'Lukas', en: 'Luke', testament: 'NT' },
  John: { osis: 'John', nl: 'Johannes', en: 'John', testament: 'NT' },
  Acts: { osis: 'Acts', nl: 'Handelingen', en: 'Acts', testament: 'NT' }
};

const CHAPTER_MAX_VERSES = {
  "Gen.1": 31, "Gen.2": 25, "Gen.3": 24, "Gen.4": 26, "Gen.5": 32, "Gen.6": 22,
  "Gen.7": 24, "Gen.8": 22, "Gen.9": 29, "Gen.10": 32, "Gen.11": 32,
  "Gen.12": 20, "Gen.13": 18, "Gen.14": 24, "Gen.15": 21, "Gen.16": 16, "Gen.17": 27,
  "Gen.18": 33, "Gen.19": 38, "Gen.20": 18, "Gen.21": 34, "Gen.22": 24,
  "Gen.23": 20, "Gen.24": 67, "Gen.25": 34,
  "Gen.26": 35, "Gen.27": 46, "Gen.28": 22,
  "Gen.29": 35, "Gen.30": 43, "Gen.31": 55, "Gen.32": 32,
  "Gen.33": 20, "Gen.34": 31, "Gen.35": 29, "Gen.36": 43,
  "Gen.37": 36, "Gen.38": 30, "Gen.39": 23, "Gen.40": 23,
  "Gen.41": 57, "Gen.42": 38, "Gen.43": 34, "Gen.44": 34,
  "Gen.45": 28, "Gen.46": 34, "Gen.47": 31, "Gen.50": 26,
  "Mal.1": 14, "Mal.2": 17,
  "Lev.16": 34, "Lev.22": 33, "Lev.23": 44,
  "Num.25": 18, "Num.26": 65, "Num.27": 23, "Num.28": 31, "Num.29": 40,
  "Num.30": 16, "Num.31": 54, "Num.32": 42, "Num.33": 56, "Num.34": 29, "Num.35": 34, "Num.36": 13,
  "Deut.1": 46, "Deut.2": 37, "Deut.3": 29, "Deut.4": 49, "Deut.5": 33, "Deut.6": 25,
  "Deut.7": 26, "Deut.8": 20, "Deut.9": 29, "Deut.10": 22, "Deut.11": 32, "Deut.12": 32,
  "Deut.13": 18, "Deut.14": 29, "Deut.15": 23, "Deut.16": 22, "Deut.17": 20, "Deut.18": 22,
  "Deut.19": 21, "Deut.20": 20, "Deut.21": 23, "Deut.22": 30, "Deut.23": 25, "Deut.24": 22,
  "Deut.25": 19, "Deut.26": 19, "Deut.27": 26, "Deut.28": 68, "Deut.29": 29, "Deut.30": 20,
  "Deut.31": 30, "Deut.32": 52, "Deut.33": 29, "Deut.34": 12,
  "1Sam.1": 28, "1Sam.2": 36, "1Sam.20": 42,
  "1Kgs.1": 53, "1Kgs.7": 51, "1Kgs.18": 46, "1Kgs.19": 21, "2Kgs.4": 44,
  "Isa.1": 31, "Isa.40": 31, "Isa.41": 29, "Isa.49": 26, "Isa.50": 11, "Isa.51": 23, "Isa.52": 15,
  "Isa.54": 17, "Isa.55": 13, "Isa.57": 21, "Isa.58": 14, "Isa.60": 22, "Isa.61": 11,
  "Isa.62": 12, "Isa.63": 19,
  "Jer.2": 37, "Jer.3": 25, "Ezek.37": 28,
  "Hos.12": 14, "Hos.13": 16, "Hos.14": 9, "Joel.2": 32, "Obad.1": 21,
  "Zech.2": 13, "Zech.3": 10, "Zech.4": 14, "Zech.14": 21,
  "Matt.2": 23, "Matt.4": 25, "Matt.10": 42, "Matt.16": 28, "Matt.18": 35, "Matt.24": 51, "Matt.25": 46,
  "Mark.11": 33,
  "Luke.2": 52, "Luke.3": 38, "Luke.17": 37, "Luke.19": 48, "Luke.24": 53,
  "Acts.2": 47,
  "John.1": 51, "John.10": 42, "John.2": 25, "John.4": 54, "John.6": 71, "John.8": 59, "John.10": 42, "John.12": 50, "John.14": 31,
  // Vayechi to Beshalach (Dec 2026 to Jan 2027)
  "Gen.48": 22, "Gen.49": 33, "1Kgs.2": 46, "John.13": 38, "Exod.1": 22, "Exod.2": 25, "Exod.3": 22, "Exod.4": 31, "Exod.5": 23, "Exod.6": 30, "Isa.27": 13, "Isa.28": 29, "Isa.29": 24, "Exod.7": 25, "Exod.8": 32, "Exod.9": 35, "Isa.66": 24, "Mark.9": 50, "Exod.10": 29, "Exod.11": 10, "Exod.12": 51, "Exod.13": 22, "Jer.46": 28, "John.19": 42, "Exod.14": 31, "Exod.15": 27, "Exod.16": 36, "Exod.17": 16, "Judg.4": 24, "Judg.5": 31, "Matt.14": 36,
  // Yitro (30 Jan 2027)
  "Exod.18": 27, "Exod.19": 25, "Exod.20": 26, "Isa.6": 13, "Isa.7": 25, "Isa.9": 21, "Matt.19": 30
};

function parseOsisRange(osisStr) {
  const parts = osisStr.split('-');
  const startPart = parts[0];
  const endPart = parts[1] || startPart;

  const startBits = startPart.split('.');
  const endBits = endPart.split('.');

  const book = startBits[0];
  const startCh = parseInt(startBits[1], 10);
  const startVs = parseInt(startBits[2], 10);
  const endCh = parseInt(endBits[1], 10);
  const endVs = parseInt(endBits[2], 10);

  return { book, startCh, startVs, endCh, endVs };
}

function generatePassageJson(studyId, passage, cachedDb, fullLexicon) {
  const { osis, osis_ranges: osisRanges, role, ref } = passage;
  const ranges = (Array.isArray(osisRanges) && osisRanges.length ? osisRanges : [osis])
    .map(parseOsisRange);

  const verses = [];
  const passageLexicon = {};
  const testaments = new Set();

  for (const range of ranges) {
    const meta = BOOK_MAP[range.book];

    if (!meta) {
      throw new Error(`Unknown OSIS book: ${range.book} in study ${studyId}`);
    }
    testaments.add(meta.testament);

    for (let c = range.startCh; c <= range.endCh; c++) {
      const vStart = (c === range.startCh) ? range.startVs : 1;
      const chapterMax = CHAPTER_MAX_VERSES[`${range.book}.${c}`] || 30;
      const vEnd = (c === range.endCh) ? range.endVs : chapterMax;

      for (let v = vStart; v <= vEnd; v++) {
        const verseKey = `${range.book}.${c}.${v}`;
        const found = cachedDb[verseKey];

        if (!found || !found.sv || !found.kjv) {
          throw new Error(`[CRITICAL ERROR] Missing authentic verse data for '${verseKey}'!`);
        }

        const verseObj = {
          osis: verseKey,
          ref: `${c}:${v}`,
          sv: found.sv,
          kjv: found.kjv,
          alignments: found.alignments || { sv: [] }
        };
        if (ranges.length > 1) {
          verseObj.book = { nl: meta.nl, en: meta.en };
        }
        if (found.notes) {
          verseObj.notes = found.notes;
        }
        verses.push(verseObj);

        // 1. Collect Hebrew/Greek lexicon entries from SV alignments
        if (found.alignments && found.alignments.sv) {
          found.alignments.sv.forEach(align => {
            if (align.strong && fullLexicon[align.strong]) {
              passageLexicon[align.strong] = fullLexicon[align.strong];
            }
          });
        }

        // 2. Collect Hebrew/Greek lexicon entries from KJV tokens
        if (found.kjv && Array.isArray(found.kjv)) {
          found.kjv.forEach(tok => {
            if (tok.s && fullLexicon[tok.s]) {
              passageLexicon[tok.s] = fullLexicon[tok.s];
            }
          });
        }
      }
    }
  }

  if (testaments.size !== 1) {
    throw new Error(`Passage '${role}' in study ${studyId} mixes testaments.`);
  }

  return {
    study: studyId,
    role,
    osis,
    ref,
    osis_ranges: Array.isArray(osisRanges) && osisRanges.length ? osisRanges : undefined,
    testament: [...testaments][0],
    verses,
    lexicon: passageLexicon
  };
}

function validateAllVerses(passageData, fileName) {
  passageData.verses.forEach(v => {
    if (!v.sv || v.sv.length < 3 || v.sv.toLowerCase().includes('placeholder') || v.sv.toLowerCase().includes('uit de statenvertaling')) {
      throw new Error(`[VALIDATION CONTROL FAILED] Verse ${v.osis} in '${fileName}' contains non-verbatim text: "${v.sv}"!`);
    }
  });
}

function buildAllPassages() {
  if (!fs.existsSync(passagesFile)) {
    console.error(`Missing manifest file: ${passagesFile}`);
    process.exit(1);
  }

  if (!fs.existsSync(cacheFile)) {
    console.error(`Missing authentic Bible cache file: ${cacheFile}`);
    process.exit(1);
  }

  if (!fs.existsSync(lexiconCacheFile)) {
    console.error(`Missing lexicon cache file: ${lexiconCacheFile}`);
    process.exit(1);
  }

  const cachedDb = JSON.parse(fs.readFileSync(cacheFile, 'utf-8'));
  for (const file of supplementalCacheFiles) {
    Object.assign(cachedDb, JSON.parse(fs.readFileSync(file, 'utf-8')));
  }
  const fullLexicon = JSON.parse(fs.readFileSync(lexiconCacheFile, 'utf-8'));
  const manifest = JSON.parse(fs.readFileSync(passagesFile, 'utf-8'));

  if (fs.existsSync(outputDir)) {
    fs.rmSync(outputDir, { recursive: true, force: true });
  }
  fs.mkdirSync(outputDir, { recursive: true });

  let totalFiles = 0;
  manifest.studies.forEach(study => {
    if (study.bible_data === false) {
      console.warn(`⚠ Skipping Bible JSON generation for ${study.id}: bible_data=false`);
      return;
    }
    study.passages.forEach(passage => {
      const jsonData = generatePassageJson(study.id, passage, cachedDb, fullLexicon);
      const fileName = `${study.id}-${passage.role}.json`;

      validateAllVerses(jsonData, fileName);

      const filePath = path.join(outputDir, fileName);
      fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2), 'utf-8');
      console.log(`✓ Verified Verbatim & Generated ${fileName} (${jsonData.verses.length} verses, ${Object.keys(jsonData.lexicon).length} lexicon lemmas)`);
      totalFiles++;
    });
  });

  const sourcesData = {
    _note: "Bible data sources and provenance manifest for Zelf de parasja lezen.",
    sv: {
      source: "Bolls.life / DutSVV",
      edition: "Statenvertaling 1637/1888 with Strong's Tagging",
      license: "Public Domain",
      notes: "Default Dutch translation"
    },
    kjv: {
      source: "Bolls.life / KJV 1769",
      edition: "King James Version 1769",
      license: "Public Domain",
      notes: "Default English translation"
    },
    lexicon: {
      source: "OpenScriptures Strong's Dictionary",
      datasets: ["OpenScriptures Strong's Hebrew Dictionary", "OpenScriptures Strong's Greek Dictionary"],
      license: "Public Domain / CC BY 4.0",
      attribution: "Lexicon data provided by OpenScriptures",
      entries: Object.keys(fullLexicon).length
    }
  };

  fs.writeFileSync(path.join(outputDir, '_sources.json'), JSON.stringify(sourcesData, null, 2), 'utf-8');
  console.log(`✓ Generated _sources.json. Total passage files created and validated: ${totalFiles}`);
}

buildAllPassages();
