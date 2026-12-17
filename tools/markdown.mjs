// Plain sentences out of the code (a comment, a gallery page's words) as Markdown: what is code in them set as code, and
// other components linked to.

const CODE = new RegExp([
  /`[^`]+`/,                                          // already said to be code
  /[\w-]+="[^"]*"/,                                   // role="menu"
  /[\w-]*<\/?[A-Za-z][^<>]*>(?:-[\w-]+)?/,                  // <Button busy>, <id>-label
  /\[?\{ [^{}]*(?:\{[^{}]*\}[^{}]*)*\}\]?(?:\[\])?/,  // [{ key, label }]
  /'[^'\s]+'(?: \| '[^'\s]+')*/,                      // 'left' | 'right'
  /\b[a-z][\w.]*\((?:[\w, .{}]*)\)/,                  // showTip(mark, content)
  /\b(?:aria|fui|fm|data)-[\w*-]+/,
  /(?<![\w-])--[a-z][\w-]*/,                          // --icon-cycle
].map((pattern) => pattern.source).join('|'), 'g');

const escaped = (text) => text.replace(/[\\*_<[\]]/g, '\\$&');

/** `text` set as code, whatever backticks it holds. */
export const code = (text) => (text.includes('`') ? `\`\` ${text} \`\`` : `\`${text}\``);

/**
 * @param {string} text
 * @param {{ props?: Set<string>, exports?: Map<string, string>, pages?: Map<string, string> }} known
 *   the props a sentence may begin with ("max keeps it short"), the page each export is on and the page of each component
 */
export function prose(text, { props = new Set(), exports = new Map(), pages = new Map() } = {}) {
  const link = (words, page) => (page ? `[${words}](${page})` : words);

  const words = (plain) => {
    const withNames = escaped(plain)
      // "max keeps it short": a sentence that begins with a prop's name.
      .replace(/(^|[.:;?)] )([a-z]\w*)(?=[ '’])/g, (all, before, word) => (props.has(word) ? `${before}\`${word}\`` : all))
      .replace(/\(([a-z]\w*)\)/g, (all, word) => (props.has(word) && !pages.has(word) ? `(\`${word}\`)` : all))
      // StatTile, DataTable: no word is written so but an export. Card and Status may be.
      .replace(/\b[A-Z][a-z]+(?:[A-Z][a-z]+)+\b/g, (name) => (exports.has(name) ? link(`\`${name}\``, exports.get(name)) : name));
    // "(a chip, or toast)": components are named in brackets by their page's name; a name with a hyphen is one anywhere.
    return withNames
      .replace(/\(([^()]*)\)/g, (_, inside) => `(${inside.replace(/(^|, |; | or |: )([a-z]+(?:-[a-z]+)*)(?=$|,|;|:| or )/g, (all, before, name) => (pages.has(name) ? `${before}${link(name, pages.get(name))}` : all))})`)
      .replace(/(?<![\w[/-])([a-z]+(?:-[a-z]+)+)(?![\w\]./-])/g, (name) => (pages.has(name) ? link(name, pages.get(name)) : name));
  };

  let out = '';
  let at = 0;
  for (const found of text.matchAll(CODE)) {
    out += words(text.slice(at, found.index));
    out += found[0].startsWith('`') ? found[0] : code(found[0]);
    at = found.index + found[0].length;
  }
  return out + words(text.slice(at));
}

/** A table, without the columns that would be empty in every row. */
export function table(head, rows) {
  const kept = head.map((_, i) => rows.some((row) => row[i]));
  const line = (cells) => `| ${cells.filter((_, i) => kept[i]).join(' | ')} |`;
  return [line(head), line(head.map(() => '---')), ...rows.map(line)].join('\n');
}

/** A table whose rows stand on their own on a phone, name over words (assets/extra.css). */
export const stacked = (rows, more = '') => `<div class="fs-stack${more}" markdown>\n\n${rows}\n\n</div>`;

export const fence = (lang, text) => `\`\`\`${lang}\n${text.trimEnd()}\n\`\`\``;

/** The parts of a page, a blank line between each; what is empty is left out. */
export const page = (...parts) => `${parts.flat(Infinity).filter(Boolean).join('\n\n')}\n`;
