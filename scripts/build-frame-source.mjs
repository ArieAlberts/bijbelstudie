// Het Frame — one source, every form.
// FRAME-METHODE.json is the single editable source of the transfer package.
// This script generates FRAME-METHODE.md (nl), FRAME-METHOD-EN.md (en) and both
// SKILL.md files from it. Run `node scripts/build-frame-source.mjs` after editing
// the JSON; `--check` only verifies that the checked-in files are in sync.
import fs from 'node:fs/promises';
import path from 'node:path';

const dir = path.resolve('public/frame');
const check = process.argv.includes('--check');
const data = JSON.parse(await fs.readFile(path.join(dir, 'FRAME-METHODE.json'), 'utf8'));

const titles = { nl: 'Het Frame — universeel protocol', en: 'The Frame — universal protocol' };
const tuple = (t, lang) => {
  const i = lang === 'nl' ? 0 : 1;
  const label = t[i], text = t[i + 2];
  return text ? `- **${label}**: ${text}` : `- **${label}**`;
};

export function protocolMarkdown(lang) {
  const out = ['# ' + titles[lang], ...data.header[lang]];
  for (const s of data.sections) {
    out.push('## ' + s.title[lang]);
    if (s.intro?.[lang]) out.push(s.intro[lang]);
    if (s.ref) {
      const v = data[s.ref];
      if (Array.isArray(v)) out.push(v.map(t => tuple(t, lang)).join('\n'));
      else if (v && typeof v[lang] === 'string') out.push(v[lang]);
      else throw Error('Unknown section reference: ' + s.ref);
    }
    if (s.items?.length) out.push(s.items.map(t => tuple(t, lang)).join('\n'));
    if (s.outro?.[lang]) out.push(s.outro[lang]);
  }
  return out.join('\n\n') + '\n';
}

const skillText = (lang, md) =>
  `---\nname: ${data.skill[lang].name}\ndescription: ${data.skill[lang].description}\n---\n\n${md}` +
  (data.skill[lang].references ? `\n${data.skill[lang].references}\n` : '');

const targets = [];
for (const [lang, name] of [['nl', 'FRAME-METHODE'], ['en', 'FRAME-METHOD-EN']]) {
  const md = protocolMarkdown(lang);
  targets.push([path.join(dir, name + '.md'), md]);
  targets.push([path.join(dir, 'skills', data.skill[lang].name, 'SKILL.md'), skillText(lang, md)]);
}

let stale = [];
for (const [file, text] of targets) {
  if (check) {
    const current = await fs.readFile(file, 'utf8').catch(() => '');
    if (current !== text) stale.push(path.relative(process.cwd(), file));
  } else {
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, text);
  }
}
if (check && stale.length) {
  throw Error('Frame files out of sync with FRAME-METHODE.json; run node scripts/build-frame-source.mjs: ' + stale.join(', '));
}
console.log(check ? 'Frame source in sync (package ' + data.package_version + ')' : 'Frame files generated from FRAME-METHODE.json (package ' + data.package_version + ')');
