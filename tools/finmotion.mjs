// The pages of FinMotion: one for each piece it has for React, one for the parts that move by themselves, one for the
// classes that ask for a movement, and one for its functions.
import fs from 'node:fs';
import path from 'node:path';
import { code, fence, page, prose, stacked, table } from './markdown.mjs';
import { fieldsTable } from './finui.mjs';
import { openProject } from './types.mjs';

const SITE = 'https://finmotion.finstats.no';
const SOURCE = 'https://github.com/finstats/finmotion/blob/main';
const FOLDER = 'finmotion/react';
const WRITTEN = '<!-- Written by tools/components.mjs from FinMotion’s own source: what is wrong here is put right there. -->';

/** The module a piece of FinMotion's for React is in. */
const HOOKS = 'components/motion/hooks.ts';
const moduleOf = (key) => (key.startsWith('use-') ? HOOKS : `components/motion/${key}.tsx`);

/** 'use-play' → 'usePlay'; 'stat-tile' → 'Stat tile'. */
const camel = (key) => key.replace(/-(.)/g, (_, c) => c.toUpperCase());
const titled = (key) => key.replaceAll('-', ' ').replace(/^./, (c) => c.toUpperCase());

const springsOf = (names, page) => names.map((name) => `[${name}](${page})`).join(', ').replace(/, ([^,]*)$/, ' and $1');

/** Two parts a class asks more of also move without it: a figure that changes, a table that is sorted. */
const MOVES_ANYWAY = new Set(['stat-tile', 'data-table']);

/** '<Motion>' as a title, which a browser would take for a tag: 'Motion'. */
const plain = (title) => title.replace(/[<>]/g, '');

const headingOf = ({ key, title }) => `${titled(key)}: ${title[0].toLowerCase()}${title.slice(1)}`;

/** The anchor MkDocs gives a heading. */
const slug = (heading) => heading.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/[\s-]+/g, '-');

const FUNCTIONS_EXAMPLE = `import { deal, flip, play } from '@/components/motion/motion';

// One element, on one of the springs. It answers the Animation.
play(card, [{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], 'drift');

// A list dealt in, one after another.
deal(list.children);

// A change of places, and each goes from where it was to where it is.
flip(list.children, () => list.append(list.firstElementChild!));`;

export async function finmotionPages(root, components) {
  // Nothing but data and types, which Node reads as it is.
  const { PAGES } = await import(path.join(root, 'site/pages.ts'));
  const pieces = PAGES.filter(({ group }) => group === 'In React');
  const parts = PAGES.filter(({ group }) => group !== 'In React');
  const asked = parts.filter(({ mark }) => mark);
  const example = (key) => fence('tsx', fs.readFileSync(path.join(root, `examples/${key}.tsx`), 'utf8'));

  const project = await openProject(root);
  const exportsOf = new Map([...new Set(pieces.map(({ key }) => moduleOf(key)))].map((file) => [file, project.exportsOf(file)]));
  const functions = project.exportsOf('lib/motion.ts');
  const [motion] = project.exportsOf('parts/index.ts').filter(({ name }) => name === 'motion');
  project.close();

  const gaps = [];
  const named = new Set();
  const typesShown = (types, from) => types.filter((type) => type.fields.length).map((type) => [
    `#### ${code(type.name)}`,
    prose(type.says),
    fieldsTable(type.fields, { heading: 'Field', said: new Map([['name', 'The spring it moves on.']]), gap: (field) => gaps.push(`${from}: ${type.name}.${field} says nothing`) }),
  ]);

  function piecePage({ key, title, line, when, springs }) {
    const file = moduleOf(key);
    const exported = exportsOf.get(file).find(({ name }) => name === (file === HOOKS ? camel(key) : titled(key)));
    const moves = springs.length ? ` It moves on ${springsOf(springs, '../springs.md')}.` : '';
    const about = exported.kind === 'function'
      ? ['## What it takes', fence('ts', exported.signature), prose(exported.says), typesShown(exported.types, key)]
      : [
        '## Props',
        prose(exported.says),
        fieldsTable(exported.fields, { said: new Map([['name', 'The spring it moves on.']]), gap: (field) => gaps.push(`${key}: ${field} says nothing`) }),
        exported.takesRest && 'Anything else goes on the element it draws: `className`, `style`, `onClick`.',
        typesShown(exported.types, key),
      ];
    return page(
      `---\ntitle: ${JSON.stringify(plain(title))}\ndescription: ${JSON.stringify(line)}\n---`,
      WRITTEN,
      `# ${code(title)}`,
      prose(line),
      `[See it move](${SITE}/#/part/${key}){ .md-button .md-button--primary } [The source](${SOURCE}/${file}){ .md-button }`,
      example(key),
      '## Import',
      fence('tsx', `import { ${exported.name} } from '@/${file.replace(/\.tsx?$/, '')}';`),
      `**When:** ${when[0].toLowerCase()}${when.slice(1)}.${moves}`,
      about,
    );
  }

  /** One of FinUI's components, and how it moves. */
  const partSection = ({ key, title, line, when, springs }, level) => {
    const { title: name, page: at } = components.get(key);
    const moves = springs.length ? `, on ${springsOf(springs, 'springs.md')}` : '';
    return [
      `${level} ${headingOf({ key, title })}`,
      prose(line),
      `**When:** ${when[0].toLowerCase()}${when.slice(1)}${moves}. [See it move](${SITE}/#/part/${key}); the component is FinUI’s [${name}](../${at}).`,
    ];
  };

  const partsPage = page(
    '---\ntitle: What moves\ndescription: The FinUI components FinMotion moves by itself, each with an example.\n---',
    WRITTEN,
    '# What moves',
    `Once [\`<Motion>\`](react/motion.md) is in the app, these FinUI components move by themselves. Nothing in the code of a page changes for it: every example here is FinUI’s component as it is always written. What waits to be asked for is on [its own page](classes.md).`,
    [...new Set(parts.map(({ group }) => group))].map((group) => {
      const here = parts.filter((part) => part.group === group && (!part.mark || MOVES_ANYWAY.has(part.key)));
      return here.length > 0 && [`## ${group}`, here.map((part) => [
        partSection(part, '###'),
        part.mark ? `Its example, with \`${part.mark}\` on it too, is under [Classes you add](classes.md#${slug(headingOf(part))}).` : example(part.key),
      ])];
    }),
  );

  const classesPage = page(
    '---\ntitle: Classes you add\ndescription: The classes that ask FinMotion for an entrance or a flourish, each with an example.\n---',
    WRITTEN,
    '# Classes you add',
    'What a person does to a component moves at once, everywhere. An entrance or a flourish would be noise on every page that is drawn again, so it waits for a class you add where it belongs.',
    stacked(table(['Class', 'On', 'What it does'], asked.flatMap((part) => part.mark.split(' · ').map((name) => [
      code(name),
      `[${components.get(part.key).title}](#${slug(headingOf(part))})`,
      prose(part.line.split(/(?<=\.)\s/).find((sentence) => sentence.includes(name))),
    ])))),
    asked.map((part) => [partSection(part, '##'), example(part.key)]),
  );

  const functionsPage = page(
    '---\ntitle: Functions\ndescription: Moving anything from script, on the four springs.\n---',
    WRITTEN,
    '# Functions',
    `Moving anything from script, on the same [four springs](springs.md), read from the page: FinUI’s Motion choice and the device’s reduced motion reach a script exactly as they reach a stylesheet. They need no React. In a React app they come from \`@/components/motion/motion\`; elsewhere from \`finmotion/lib/motion\`. In a component, a [hook](react/use-play.md) or a [piece](react/motion.md) does the same and stops by itself when the component goes.`,
    fence('ts', FUNCTIONS_EXAMPLE),
    '## The whole of FinMotion, without React',
    fence('ts', motion.signature),
    prose(motion.says),
    '## One by one',
    functions.toSorted((a, b) => place(a) - place(b)).map((fn) => [`### ${code(`${fn.name}()`)}`, fence('ts', fn.signature), prose(fn.says), typesShown(fn.types.filter(once()), fn.name)]),
  );

  /** Those a page calls come before those the others are made of. */
  function place({ name }) {
    const at = ['play', 'deal', 'flip', 'noted', 'rearranged', 'whenSeen', 'pen', 'follower', 'ended', 'settle', 'spring'].indexOf(name);
    return at < 0 ? Infinity : at;
  }

  /** A type is written out where it is first named. */
  function once() {
    return (type) => !named.has(type.name) && named.add(type.name);
  }

  return {
    gaps,
    files: [
      ...pieces.map((piece) => [`${FOLDER}/${piece.key}.md`, piecePage(piece)]),
      ['finmotion/parts.md', partsPage],
      ['finmotion/classes.md', classesPage],
      ['finmotion/functions.md', functionsPage],
    ],
    nav: [
      '- What moves: finmotion/parts.md',
      '- Classes you add: finmotion/classes.md',
      '- In React:',
      ...pieces.map(({ key, title }) => `    - "${plain(title)}": ${FOLDER}/${key}.md`),
      '- Functions: finmotion/functions.md',
    ],
  };
}
