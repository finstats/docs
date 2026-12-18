// Writes the pages of FinUI's components (docs/finui/components/) and of FinMotion's pieces (docs/finmotion/react/, parts.md,
// classes.md and functions.md), and lists them in mkdocs.yml, from the two libraries beside this repository: each example is
// the file that is type-checked there, each props table is read from the types. What a person has to say besides goes into
// snippets/ (more examples, each with a heading and a line of its own), and everything else into FinUI and FinMotion.
//
//   node tools/components.mjs           type-checks the snippets, then writes the pages
//   node tools/components.mjs --check   writes nothing, and fails when a page is not what it would write
//   … --gaps                            names each prop and field nobody has described, besides
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { finmotionPages } from './finmotion.mjs';
import { finuiPages } from './finui.mjs';

const DOCS = path.resolve(import.meta.dirname, '..');
const checkOnly = process.argv.includes('--check');

const libraries = {
  finui: path.resolve(process.env.FINUI_DIR ?? path.join(DOCS, '../finui')),
  finmotion: path.resolve(process.env.FINMOTION_DIR ?? path.join(DOCS, '../finmotion')),
};

/** Between two markers in mkdocs.yml, the part of its nav that lists the written pages. */
function withNav(config, section, lines) {
  const block = new RegExp(`( *)(# ${section}: .*\\n)[\\s\\S]*?( *# end of ${section}\\n)`);
  if (!block.test(config)) throw new Error(`mkdocs.yml has no place for ${section}`);
  return config.replace(block, (_, indent, start, end) => `${indent}${start}${lines.map((line) => `${indent}${line}\n`).join('')}${end}`);
}

/** Every page there is in the folders that hold nothing but written ones. */
const writtenPages = (folder) => (fs.existsSync(path.join(DOCS, folder)) ? fs.readdirSync(path.join(DOCS, folder)).map((file) => `${folder}/${file}`) : []);

function typeCheckSnippets() {
  const tsc = path.join(libraries.finui, 'node_modules/.bin/tsc');
  execFileSync(tsc, ['-p', path.join(DOCS, 'snippets')], { stdio: 'inherit' });
}

typeCheckSnippets();

const finui = await finuiPages(libraries.finui, path.join(DOCS, 'snippets/finui'));
const finmotion = await finmotionPages(libraries.finmotion, finui.components);

const files = new Map([...finui.files, ...finmotion.files].map(([file, text]) => [`docs/${file}`, text]));
const config = fs.readFileSync(path.join(DOCS, 'mkdocs.yml'), 'utf8');
files.set('mkdocs.yml', withNav(withNav(config, 'components', finui.nav), 'pieces', finmotion.nav));

const left = ['docs/finui/components', 'docs/finmotion/react'].flatMap(writtenPages).filter((file) => !files.has(file));
const changed = [...files].filter(([file, text]) => !fs.existsSync(path.join(DOCS, file)) || fs.readFileSync(path.join(DOCS, file), 'utf8') !== text);

if (checkOnly) {
  const stale = [...changed.map(([file]) => file), ...left];
  for (const file of stale) console.error(`✗ ${file} is not what FinUI and FinMotion say now`);
  if (stale.length) process.exit(1);
} else {
  for (const file of left) fs.rmSync(path.join(DOCS, file));
  for (const [file, text] of changed) {
    fs.mkdirSync(path.dirname(path.join(DOCS, file)), { recursive: true });
    fs.writeFileSync(path.join(DOCS, file), text);
  }
}
if (process.argv.includes('--gaps')) for (const gap of [...finui.gaps, ...finmotion.gaps]) console.log(`  ${gap}`);
console.log(`✓ ${files.size - 1} pages, ${changed.length} ${checkOnly ? 'out of date' : 'written'}`);
