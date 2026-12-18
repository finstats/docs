// The pages of FinUI's components, one each: its example, how it is imported, when to use it, more examples, its props and
// its states.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { code, fence, page, prose, stacked, table } from './markdown.mjs';
import { openProject } from './types.mjs';

const SITE = 'https://finui.finstats.no';
const SOURCE = 'https://github.com/finstats/finui/blob/main';
const FOLDER = 'finui/components';
const WRITTEN = '<!-- Written by tools/components.mjs from FinUI’s own source: what is wrong here is put right there. -->';

const KINDS = [
  { key: 'primitive', title: 'Primitives', line: 'The controls and marks everything else is made of.' },
  { key: 'pattern', title: 'Patterns', line: 'Whole parts of a page: lists, tables, dialogs, menus.' },
  { key: 'chart', title: 'Charts', line: 'Numbers drawn.' },
];

/** 'stat-tile' → 'Stat tile'. */
const titleOf = (name) => name.replaceAll('-', ' ').replace(/^./, (c) => c.toUpperCase());

/** What the gallery says of each component: gallery/<name>.tsx, bundled, since Node does not read JSX. */
async function readGallery(root, names) {
  const { bundle } = await import(path.join(root, 'tools/bundle.mjs'));
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'finui-docs-'));
  const outfile = path.join(folder, 'gallery.mjs');
  const contents = names.map((name, i) => `export { meta as _${i} } from '@/gallery/${name}';`).join('\n');
  try {
    await bundle({ stdin: { contents, resolveDir: root, loader: 'ts' }, outfile, platform: 'node' });
    const metas = await import(outfile);
    return new Map(names.map((name, i) => [name, metas[`_${i}`]]));
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
}

/** The snippets of a component: snippets/finui/<name>/<n>-<what>.tsx, each opening with "// # Its heading" and what there
 *  is to say of it. */
export function snippetsOf(folder) {
  if (!fs.existsSync(folder)) return [];
  return fs.readdirSync(folder).sort().map((file) => {
    const text = fs.readFileSync(path.join(folder, file), 'utf8');
    const [, heading, says, source] = text.match(/^\/\/ # (.+)\n((?:\/\/.*\n)*)\n([\s\S]+)$/) ?? [];
    if (!heading) throw new Error(`${path.join(folder, file)} does not begin with "// # A heading"`);
    return { heading, says: says.replace(/^\/\/ ?/gm, '').trim().replace(/\n/g, ' '), source };
  });
}

/** `import { … } from '…'`, on as many lines as it needs. */
function importLine(names, from) {
  const line = `import { ${names.join(', ')} } from '${from}';`;
  if (line.length <= 92) return line;
  const rows = [''];
  for (const name of names) {
    if (`${rows.at(-1)} ${name},`.length > 78) rows.push('');
    rows[rows.length - 1] += `${rows.at(-1) ? ' ' : ''}${name},`;
  }
  return `import {\n${rows.map((row) => `  ${row}`).join('\n')}\n} from '${from}';`;
}

/** What is said of a thing under a name that may stand for several: { 'title, sub': '…' }. */
const wordsFor = (said = {}) => new Map(Object.entries(said).flatMap(([names, text]) => names.split(', ').map((name) => [name, text])));

/** What the gallery says of a prop, without the type it sometimes opens with: the table has that beside it. Nothing when
 *  that was all. "(value) => …, in the same shape" → "In the same shape". */
function withoutType(text = '') {
  const left = text.replace(/^\([^)]*\) => …?[\s,;:]*/, '').replace(/^('[^']*'( \| '[^']*')*)([\s:.]|$)/, '').trim();
  return /^(as|the same)\b/i.test(left) ? '' : left;
}

/** A table's cell is a sentence. */
const sentence = (text) => {
  const whole = text.replace(/\s*\n\s*/g, ' ').trim();
  return whole && `${whole[0].toUpperCase()}${whole.slice(1)}${/[.!?…]$/.test(whole) ? '' : '.'}`;
};

/** A table of props, or of a type's fields. `gap(field)` is told of one nobody has described. */
export function fieldsTable(fields, { heading = 'Prop', said = new Map(), known = {}, gap = () => {} } = {}) {
  const rows = fields.filter((field) => field.type).map((field) => {
    const says = field.says || withoutType(said.get(field.name)) || USUAL[field.name];
    if (!says) gap(field.name);
    return [
      `${code(field.name)}${field.required ? ' *' : ''}`,
      code(field.type),
      field.default && code(field.default),
      prose(sentence(says ?? ''), known),
    ];
  });
  const hasDefaults = rows.some(([, , fallback]) => fallback);
  return stacked(table([heading, 'Type', 'Default', 'What it does'], rows), ` fs-props${hasDefaults ? ' fs-props--defaults' : ''}`);
}

/** What these are is the same everywhere, and said nowhere. */
const USUAL = {
  children: 'What is in it.',
  className: 'A class of yours, beside its own.',
  ref: 'The element it draws.',
  disabled: 'Shown, and cannot be used.',
  open: 'Whether it is there.',
  title: 'Its heading.',
  key: 'What tells it from the others.',
  label: 'Its words.',
  name: 'Its name.',
  href: 'Where it leads.',
  icon: 'The icon before its words.',
  value: 'Its value.',
  onChange: 'Told each new value.',
};

/** Does the component take everything of another one on its page? Then it says so rather than repeating the table. */
function sameAs(component, others) {
  if (component.fields.length < 5) return undefined;
  const mine = new Map(component.fields.map((f) => [f.name, f.type]));
  return others.find(({ fields }) => {
    const shared = fields.filter((f) => mine.get(f.name) === f.type);
    return shared.length === component.fields.length && fields.length - shared.length <= 4;
  });
}

/** Types of two hundred names, which have a page of their own. */
const LISTED_ELSEWHERE = new Set(['IconName']);

const list = (names) => names.map(code).join(', ').replace(/, ([^,]*)$/, ' and $1');

export async function finuiPages(root, snippets) {
  const registry = JSON.parse(fs.readFileSync(path.join(root, 'registry.json'), 'utf8'));
  const names = registry.components.map(({ name }) => name);
  const gallery = await readGallery(root, names);
  const project = await openProject(root);
  const modules = new Map(names.map((name) => [name, project.exportsOf(`components/ui/${name}.tsx`)]));
  project.close();

  const gaps = [];
  const exports = new Map([...modules].flatMap(([name, all]) => all.map((e) => [e.name, `${name}.md`])));
  const pages = new Map(names.map((name) => [name, `${name}.md`]));

  /** What the gallery says of a type's fields, on this component's page or on the page of the one that declares it. */
  function wordsOnType(type, name) {
    const bare = type.name.replace(/<.*/, '');
    for (const page of [name, path.basename(type.file).replace(/\..*/, '')]) {
      const drawn = new Set(modules.get(page)?.map((e) => e.name));
      const entry = Object.entries(gallery.get(page)?.props ?? {})
        .find(([key, said]) => key === bare || (!drawn.has(key) && describes(said, type.fields)));
      if (entry) return { key: page === name ? entry[0] : undefined, words: wordsFor(entry[1]) };
    }
    return { words: new Map() };
  }

  /** A component's exports in the order the gallery speaks of them, the one the page is about first. */
  function inOrder(name) {
    const order = Object.keys(gallery.get(name).props).map((key) => key.match(/^<?(\w+)/)?.[1]);
    const place = (e) => (order.includes(e.name) ? order.indexOf(e.name) : order.length);
    return modules.get(name).toSorted((a, b) => place(a) - place(b));
  }

  function componentPage({ name, requires }) {
    const meta = gallery.get(name);
    const all = inOrder(name);
    const elsewhere = (map) => new Map([...map].map(([key, at]) => [key, at === `${name}.md` ? '' : at]));
    const about = (props) => ({ props, exports: elsewhere(exports), pages: elsewhere(pages) });
    const known = about(new Set(all.flatMap((e) => e.fields.map((f) => f.name))));
    const says = (text) => prose(text, known);

    const listed = (texts, links = about(new Set())) => `${texts.map((text) => prose(text, links)).join(', ')}.`.replace(/\.+$/, '.');

    const told = new Set();
    const typesShown = new Set();
    const drawn = [];

    /** The types a component's props name, once each on a page: those with fields as tables, the rest as they are written. */
    const typesOf = (types) => {
      const fresh = types.filter((type) => !typesShown.has(type.name) && !LISTED_ELSEWHERE.has(type.name));
      for (const type of fresh) typesShown.add(type.name);
      const tables = fresh.filter((type) => type.fields.length).map((type) => {
        const { key, words } = wordsOnType(type, name);
        if (key) told.add(key);
        const gap = (field) => gaps.push(`${name}: ${type.name}.${field} says nothing`);
        return [`#### ${code(type.name)}`, says(type.says), fieldsTable(type.fields, { heading: 'Field', said: words, known, gap })];
      });
      const aliases = fresh.filter((type) => type.signature).map((type) => `type ${type.name} = ${type.signature};`);
      return [tables, aliases.length > 0 && fence('ts', aliases.join('\n'))];
    };

    const reference = all.map((exported) => {
      const key = [exported.name, `<${exported.name} />`].find((k) => k in meta.props)
        ?? Object.keys(meta.props).find((k) => k.startsWith(`${exported.name}(`));
      if (key) told.add(key);
      const { '': whole, '...props': rest, ...said } = meta.props[key] ?? {};
      if (exported.kind === 'function') {
        return [
          `### ${code(`${exported.name}()`)}`,
          says(exported.says || whole || ''),
          fence('ts', exported.signature),
          typesOf(exported.types),
        ];
      }
      const like = sameAs(exported, drawn);
      drawn.push(exported);
      const missing = like?.fields.filter((f) => !exported.fields.some((g) => g.name === f.name)).map((f) => f.name);
      return [
        `### ${code(`<${exported.name}>`)}`,
        says(exported.says || whole || ''),
        like
          ? `It takes the props of ${code(`<${like.name}>`)}${missing.length ? `, but for ${list(missing)}` : ''}.`
          : exported.fields.length > 0 && fieldsTable(exported.fields, {
            said: wordsFor(said),
            known,
            gap: (field) => gaps.push(`${name}: <${exported.name} ${field}> says nothing`),
          }),
        !rest && exported.takesRest && 'Anything else goes on the element it draws: `className`, `style`, `onClick`.',
        rest && sentence(says(rest).replace(/: (.*)$/, (_, names) => `: ${names.split(', ').map((word) => (/^[\w-]+$/.test(word) ? code(word) : word)).join(', ')}`)),
        typesOf(exported.types),
      ];
    });

    // What the gallery lists besides: a helper in another file, a command.
    const others = Object.entries(meta.props).filter(([key]) => !told.has(key)).map(([key, said]) => {
      const parts = Object.entries(said).map(([field, text]) => (/^$|^returns$|^→/.test(field) ? says(text) : `${code(field)}: ${says(text)}`));
      return `- ${/^[A-Z]+$/.test(key) ? key : code(key)}: ${parts.join('; ')}`;
    });

    const isRequired = all.some((e) => e.fields.some((f) => f.required) || e.types.some((t) => t.fields.some((f) => f.required)));
    const made = requires.filter((other) => pages.has(other)).map((other) => `[${titleOf(other)}](${other}.md)`);

    return page(
      `---\ntitle: ${titleOf(name)}\ndescription: ${JSON.stringify(meta.purpose)}\n---`,
      WRITTEN,
      `# ${titleOf(name)}`,
      says(meta.purpose),
      `[See it live](${SITE}/#/${name}){ .md-button .md-button--primary } [The source](${SOURCE}/components/ui/${name}.tsx){ .md-button }`,
      fence('tsx', fs.readFileSync(path.join(root, `examples/${name}.tsx`), 'utf8')),
      '## Import',
      fence('tsx', importLine(all.map((e) => e.name), `@/components/ui/${name}`)),
      `It comes with the rest of [FinUI](../using.md)${made.length ? `, and is built with ${made.join(', ').replace(/, ([^,]*)$/, ' and $1')}` : ''}.`,
      '## When to use it',
      says(meta.use),
      meta.avoid && ['**Not for:** ' + says(meta.avoid)],
      meta.variants.length > 0 && `**Comes as:** ${listed(meta.variants)}`,
      snippetsFor(name),
      '## Props',
      isRequired && 'One marked * has to be given.',
      reference,
      others.length > 0 && ['### Besides', others.join('\n')],
      '## Keyboard and accessibility',
      says(meta.a11y),
      meta.states.length > 0 && `**States:** ${listed(meta.states, { exports: known.exports })}`,
    );
  }

  function snippetsFor(name) {
    const all = snippetsOf(path.join(snippets, name));
    return all.length > 0 && ['## More examples', all.map(({ heading, says, source }) => [`### ${heading}`, says, fence('tsx', source)])];
  }

  const unknown = fs.readdirSync(snippets).filter((name) => !names.includes(name));
  if (unknown.length) throw new Error(`snippets/finui/ has ${unknown.join(', ')}, which FinUI has not`);

  const ofKind = (kind) => registry.components.filter((c) => c.category === kind).sort((a, b) => a.name.localeCompare(b.name));

  const index = page(
    '---\ntitle: Components\ndescription: Every component of FinUI, each with an example to copy.\n---',
    WRITTEN,
    '# Components',
    `${names.length} of them, each with an example to copy, its props and its keys. They are all [live in the gallery](${SITE}/#/components), where every one can be switched about in light, in dark and at a phone’s width.`,
    KINDS.map(({ key, title, line }) => [
      `## ${title}`,
      line,
      `<div class="fs-index" markdown>\n\n${ofKind(key).map(({ name }) => `- [${titleOf(name)}](${name}.md)\n  ${prose(firstSentence(gallery.get(name).purpose))}`).join('\n')}\n\n</div>`,
    ]),
  );

  return {
    gaps,
    /** What FinMotion's pages link to. */
    components: new Map(names.map((name) => [name, { title: titleOf(name), page: `${FOLDER}/${name}.md` }])),
    files: [
      [`${FOLDER}/index.md`, index],
      ...registry.components.map((component) => [`${FOLDER}/${component.name}.md`, componentPage(component)]),
    ],
    nav: [
      '- Components:',
      `    - ${FOLDER}/index.md`,
      ...KINDS.flatMap(({ key, title }) => [`    - ${title}:`, ...ofKind(key).map(({ name }) => `        - ${titleOf(name)}: ${FOLDER}/${name}.md`)]),
    ],
  };
}

const firstSentence = (text) => text.split(/(?<=\.)\s/)[0];

/** Are these words about a type with these fields? */
const describes = (said, fields) => {
  const names = [...wordsFor(said).keys()].filter((name) => name !== '...props');
  return names.length > 1 && names.every((name) => fields.some((f) => f.name === name));
};
