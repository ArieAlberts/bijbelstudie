// Retrieve public-domain DSV/KJV verses (with Strong tags) for upcoming parashot from Bolls.life.
// Run in GitHub Actions only; the resulting snapshots are committed so site builds stay offline.
// Usage: node scripts/fetch-upcoming-bible-caches.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const lexicon = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/full-lexicon-cache.json'), 'utf8'));
const B = { Gen: 1, Exod: 2, Judg: 7, '1Kgs': 11, Isa: 23, Jer: 24, Matt: 40, Mark: 41, John: 43 };
const NT = ['Matt', 'Mark', 'John'];
// last: null means "to the end of the chapter" (taken from the source, both translations must agree).
const r = (osis, ch, first, last = null) => ({ osis, book: B[osis], ch, first, last });
const PARASHOT = {
  vayechi: [r('Gen', 47, 28), r('Gen', 48, 1), r('Gen', 49, 1), r('Gen', 50, 1),
    r('1Kgs', 2, 1, 12), r('John', 13, 1, 19)],
  shemot: [r('Exod', 1, 1), r('Exod', 2, 1), r('Exod', 3, 1), r('Exod', 4, 1), r('Exod', 5, 1), r('Exod', 6, 1, 1),
    r('Isa', 27, 6), r('Isa', 28, 1, 13), r('Isa', 29, 22, 23), r('Matt', 2, 1, 12)],
  vaera: [r('Exod', 6, 2), r('Exod', 7, 1), r('Exod', 8, 1), r('Exod', 9, 1),
    r('Isa', 66, 1), r('Mark', 9, 40, 50)],
  bo: [r('Exod', 10, 1), r('Exod', 11, 1), r('Exod', 12, 1), r('Exod', 13, 1, 16),
    r('Jer', 46, 13, 28), r('John', 19, 31, 37)],
  beshalach: [r('Exod', 13, 17), r('Exod', 14, 1), r('Exod', 15, 1), r('Exod', 16, 1), r('Exod', 17, 1),
    r('Judg', 4, 4), r('Judg', 5, 1), r('Matt', 14, 22, 33)],
  yitro: [r('Exod', 18, 1), r('Exod', 19, 1), r('Exod', 20, 1),
    r('Isa', 6, 1), r('Isa', 7, 1, 6), { ...r('Isa', 9, 5, 6), isa9: true }, r('Matt', 19, 16, 26)],
};

function decodeEntities(text) {
  return text.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#([0-9]+);/g, (_, n) => String.fromCodePoint(parseInt(n, 10)))
    .replace(/&(nbsp|amp|lt|gt|quot|apos|rsquo|lsquo|ldquo|rdquo|mdash|ndash);/gi, (_, name) =>
      ({ nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", rsquo: '’',
        lsquo: '‘', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–' })[name.toLowerCase()]);
}

function strongCode(raw, prefix) {
  const cleaned = String(raw).trim().toUpperCase();
  const m = cleaned.match(/^([GH])?0*([0-9]{1,5})$/);
  if (!m || (m[1] && m[1] !== prefix)) return null;
  const code = prefix + String(Number(m[2]));
  // Only mark a word as clickable when its Strong number occurs in our lexicon.
  return lexicon[code] ? code : null;
}

// Extract the text and positional Strong markings without rewriting Scripture.
function parseTaggedVerse(html, prefix) {
  const input = String(html || '').replace(/<br\s*\/?>/gi, ' ')
    .replace(/^\s*\[\d{1,3}:\d{1,3}\]\s*/, '');
  const parts = input.split(/(<s\b[^>]*>[\s\S]*?<\/s>)/gi);
  let text = '';
  const marks = [];
  let previousMarkStart = -1;
  for (const part of parts) {
    const match = part.match(/^<s\b[^>]*>\s*([GH]?\d+)\s*<\/s>$/i);
    if (match) {
      const strong = strongCode(match[1], prefix);
      if (!strong) continue;
      const found = text.match(/([\p{L}\p{N}][\p{L}\p{N}'’\-]*)(?:[^\p{L}\p{N}]*)$/u);
      if (!found) continue;
      const start = text.lastIndexOf(found[1]);
      if (start === previousMarkStart) continue;
      previousMarkStart = start;
      marks.push({ surface: found[1], charStart: start, charEnd: start + found[1].length,
        strong, status: 'source-tagged' });
    } else {
      // Formatting markup is removed; text between tags is retained.
      const visible = decodeEntities(part.replace(/<[^>]*>/g, ''))
        .replace(/\u00a0/g, ' ').replace(/\s+/g, ' ');
      text += text.endsWith(' ') && visible.startsWith(' ') ? visible.trimStart() : visible;
    }
  }
  const leftTrim = text.length - text.trimStart().length;
  text = text.trim();
  const alignments = marks.map(m => ({
    ...m, charStart: m.charStart - leftTrim, charEnd: m.charEnd - leftTrim
  })).filter(m => m.charStart >= 0 && text.slice(m.charStart, m.charEnd) === m.surface);
  if (text.length < 12 || /<[^>]+>/.test(text)) {
    throw new Error('Suspicious or empty source verse: ' + text.slice(0, 100));
  }
  return { text, alignments };
}

function removeEnglishMarginalNotes(verse) {
  // Bolls KJV embeds the 1769 marginal glosses after the verse as inline text.
  // Keep biblical words in the reader; do not display glosses as if Scripture.
  const pattern = /\s+[\p{L}][\p{L}’'\- ]{0,24}:\s*(?:Heb\.|Gr\.|that is,|or,)/iu;
  const offset = verse.text.search(pattern);
  if (offset < 0) return verse;
  return {
    text: verse.text.slice(0, offset).trimEnd(),
    alignments: verse.alignments.filter(a => a.charEnd <= offset)
  };
}

function englishTokens(verse, prefix) {
  const tokens = [];
  const words = [...verse.text.matchAll(/\S+/g)];
  for (const word of words) {
    // Matching by source character range avoids attaching punctuation to wrong words.
    const annotation = verse.alignments.find(m => m.charStart >= word.index
      && m.charStart < word.index + word[0].length);
    tokens.push({ t: word[0], s: annotation?.strong || null });
  }
  return tokens;
}

async function chapter(translation, book, ch) {
  const url = 'https://bolls.life/get-text/' + translation + '/' + book + '/' + ch + '/';
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(25000),
        headers: { 'User-Agent': 'Parasja.nl Bible cache builder (limited chapter retrieval)' } });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      const verses = Array.isArray(data) ? data : data?.verses;
      if (!Array.isArray(verses) || verses.length < 2) {
        throw new Error('Unexpected API chapter JSON');
      }
      return new Map(verses.map(v => [Number(v.verse), String(v.text || '')]));
    } catch (error) {
      if (attempt === 3) throw new Error(url + ': ' + error.message);
      await new Promise(resolve => setTimeout(resolve, 1200 * attempt));
    }
  }
}


const cacheMap = new Map();
async function cached(translation, book, ch) {
  const key = translation + '/' + book + '/' + ch;
  if (!cacheMap.has(key)) cacheMap.set(key, await chapter(translation, book, ch));
  return cacheMap.get(key);
}

const summary = {};
const ONLY = process.argv[2];
for (const [id, chapters] of Object.entries(PARASHOT)) {
  if (ONLY && id !== ONLY) continue;
  const output = {};
  for (const c of chapters) {
    const svVerses = await cached('DSV', c.book, c.ch);
    const kjvVerses = await cached('KJV', c.book, c.ch);
    const svMax = Math.max(...svVerses.keys());
    const kjvMax = Math.max(...kjvVerses.keys());
    const last = c.last ?? svMax;
    if (c.last == null && svMax !== kjvMax) {
      throw new Error(`${c.osis} ${c.ch}: DSV has ${svMax} verses, KJV ${kjvMax}; set an explicit range`);
    }
    const prefix = NT.includes(c.osis) ? 'G' : 'H';
    let shift = 0, first = c.first;
    if (c.isa9) {
      // SV follows the Hebrew numbering in Isaiah 9 ("Want een Kind is ons geboren" = 9:5), KJV is one verse later.
      if (/Kind/.test(svVerses.get(5) || '') && /child is born/i.test(kjvVerses.get(6) || '')) shift = 1;
      else if (/Kind/.test(svVerses.get(6) || '')) { first = 6; }
      else throw new Error('Isaiah 9 numbering not recognised');
      console.log('Isaiah 9: shift=' + shift + ', first=' + first);
    }
    const lastV = c.isa9 ? first + 1 : last;
    for (let verse = first; verse <= lastV; verse++) {
      const vid = c.osis + '.' + c.ch + '.' + verse;
      if (!svVerses.has(verse) || !kjvVerses.has(verse + shift)) throw new Error(vid + ' missing in DSV or KJV response');
      const sv = parseTaggedVerse(svVerses.get(verse), prefix);
      const en = removeEnglishMarginalNotes(parseTaggedVerse(kjvVerses.get(verse + shift), prefix));
      output[vid] = { sv: sv.text, alignments: { sv: sv.alignments }, kjv: englishTokens(en, prefix) };
    }
    console.log(`${id}: ${c.osis} ${c.ch}:${c.first}-${last} (chapter has ${svMax} verses)`);
    summary[`${c.osis}.${c.ch}`] = svMax;
  }
  const target = path.join(ROOT, 'scripts', id + '-bible-cache.json');
  fs.writeFileSync(target, JSON.stringify(output, null, 2) + '\n');
  console.log(`Wrote ${Object.keys(output).length} verses to ${target}`);
}
const sumPath = path.join(ROOT, 'scripts', 'upcoming-chapter-max.json');
const prev = fs.existsSync(sumPath) ? JSON.parse(fs.readFileSync(sumPath, 'utf8')) : {};
fs.writeFileSync(sumPath, JSON.stringify({ ...prev, ...summary }, null, 2) + '\n');
