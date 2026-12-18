import { options } from 'preact';

/** Read as a browser reads it, which drops controls and spaces first. */
const isScript = (address: unknown) => /^javascript:/i.test(String(address).replace(/[\0-\x20]/g, ''));

const before = options.vnode;
options.vnode = (vnode) => {
  if (typeof vnode.type === 'string') {
    const props = vnode.props as Record<string, unknown>;
    // In SVG an attribute's name is case-sensitive: a chart written with tabIndex is passed by.
    if ('tabIndex' in props) {
      props.tabindex = props.tabIndex;
      delete props.tabIndex;
    }
    // "Do not check the spelling" has to be said; Preact leaves the attribute out.
    if (props.spellCheck === false) props.spellCheck = 'false';
    // An address that is a script is refused by React and followed by Preact.
    for (const name of ['href', 'src', 'action', 'formAction', 'xlinkHref']) {
      if (isScript(props[name])) delete props[name];
    }
  }
  before?.(vnode);
};
