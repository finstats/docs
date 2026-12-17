// What a TypeScript module of FinUI's or FinMotion's exports, read from its types and their comments: the components with
// their props, the functions with their signatures, and the types the props name. The TypeScript that reads them is the one
// that library is checked with.
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

/**
 * @typedef {{ name: string, type: string, required: boolean, default: string, says: string }} Field  a prop, or a field of a type
 * @typedef {{ name: string, says: string, kind: 'component' | 'function' | 'type', signature: string, fields: Field[],
 *   types?: Export[], takesRest?: boolean }} Export  `types`: those of ours it names; `takesRest`: what an element takes, besides
 */

const oneLine = (text) => text.replace(/\s+/g, ' ').trim();

/** A default as a reader sees it: a text FinUI writes itself, say('chip.remove', 'Remove'), is the English one until an
 *  app hands it others. */
const asRead = (text) => oneLine(text).replace(/\bsay\('[\w.]+', ('[^']*')\)/g, '$1').replace(/ as \w+$/, '');

/** Opens the project whose tsconfig.json is in `root`. */
export async function openProject(root) {
  const { resolve } = createRequire(path.join(root, 'package.json'));
  const [{ API }, { SyntaxKind }] = await Promise.all(
    ['typescript/unstable/sync', 'typescript/unstable/ast'].map((name) => import(pathToFileURL(resolve(name)))),
  );
  const api = new API({ cwd: root });
  const config = path.join(root, 'tsconfig.json');
  const project = api.updateSnapshot({ openProjects: [config] }).getProject(config);
  const { checker, program } = project;

  const isOurs = (handle) => !handle.path.includes('/node_modules/');
  const declarationOf = (symbol) => symbol?.declarations.find(isOurs)?.resolve(project);
  /** The documentation comment of a declaration; a paragraph's line breaks are only how it was wrapped. */
  const saysOf = (symbol) => checker.getDocumentationCommentOfSymbol(symbol).split(/\n{2,}/).map(oneLine).filter(Boolean).join('\n\n');

  /** The declared type a type node names, with what stands for it when it is an alias of something short. */
  function aliasOf(reference) {
    let symbol = checker.getSymbolAtLocation(reference.typeName);
    let declaration = declarationOf(symbol);
    if (declaration?.kind === SyntaxKind.ImportSpecifier || declaration?.kind === SyntaxKind.ExportSpecifier) {
      symbol = checker.getAliasedSymbol(symbol);
      declaration = declarationOf(symbol);
    }
    return { symbol, declaration };
  }

  const isShort = (node) =>
    node.kind === SyntaxKind.LiteralType
    || [SyntaxKind.StringKeyword, SyntaxKind.NumberKeyword, SyntaxKind.BooleanKeyword].includes(node.kind)
    || (node.kind === SyntaxKind.UnionType && node.types.every(isShort));

  /** Finds the types of ours a node names. */
  function eachReference(node, visit) {
    if (node.kind === SyntaxKind.TypeReference) visit(node);
    node.forEachChild((child) => void eachReference(child, visit));
  }

  /** A type as it is written, but with the words of a choice in place of its name: 'left' | 'right', not DrawerSide. */
  function written(node) {
    const start = node.getStart();
    const swaps = [];
    eachReference(node, (reference) => {
      const { declaration } = aliasOf(reference);
      if (declaration?.kind !== SyntaxKind.TypeAliasDeclaration || !isShort(declaration.type)) return;
      const inner = written(declaration.type);
      const isPart = reference !== node && reference.parent.kind !== SyntaxKind.UnionType;
      swaps.push({ from: reference.getStart() - start, to: reference.getEnd() - start, text: isPart && inner.includes('|') ? `(${inner})` : inner });
    });
    let text = node.getText();
    for (const { from, to, text: swapped } of swaps.reverse()) text = text.slice(0, from) + swapped + text.slice(to);
    return oneLine(text).replace(/([=(<] ?)\| /g, '$1').replace(/^\| /, '');
  }

  /** The defaults a function's parameter is taken apart with: { size: "'md'" }. */
  function defaultsOf(pattern, declaration) {
    const found = {};
    const read = (binding) => {
      for (const element of binding.elements ?? []) {
        if (element.initializer) found[(element.propertyName ?? element.name).getText()] = asRead(element.initializer.getText());
      }
    };
    if (pattern.kind === SyntaxKind.ObjectBindingPattern) read(pattern);
    // `function Button(given) { const { size = 'md' } = given; … }`
    else {
      for (const statement of declaration.body?.statements ?? []) {
        for (const { name, initializer } of statement.declarationList?.declarations ?? []) {
          if (name.kind === SyntaxKind.ObjectBindingPattern && initializer?.getText() === pattern.getText()) read(name);
        }
      }
    }
    return found;
  }

  /** The fields of a type that are ours: what it takes from React's own types is not listed one by one. */
  function fieldsOf(type, defaults = {}) {
    const members = type.isUnionType() ? type.getTypes() : [type];
    const fields = new Map();
    for (const member of members) {
      for (const property of checker.getPropertiesOfType(member)) {
        const declaration = declarationOf(property);
        if (!declaration || !declaration.type && declaration.kind !== SyntaxKind.MethodSignature) continue;
        const text = declaration.type ? written(declaration.type) : oneLine(declaration.getText());
        const known = fields.get(property.name);
        if (known) {
          if (!known.types.includes(text) && text !== 'undefined') known.types.push(text);
          known.seen += 1;
          known.says ||= saysOf(property);
          continue;
        }
        fields.set(property.name, {
          types: text === 'undefined' ? [] : [text],
          seen: 1,
          optional: !!declaration.questionToken || !!declaration.postfixToken,
          says: saysOf(property),
        });
      }
    }
    return [...fields].map(([name, { types, seen, optional, says }]) => ({
      name,
      type: types.join(' | '),
      required: !optional && seen === members.length && !(name in defaults),
      default: defaults[name] ?? '',
      says,
    }));
  }

  /** Does it take what an element of the page does (a class, a style, a press), besides its own props? */
  const takesRest = (type) => (type.isUnionType() ? type.getTypes() : [type])
    .some((member) => checker.getPropertiesOfType(member).some((p) => p.name === 'style' && !declarationOf(p)));

  /** The types of ours the fields name, and those these name in turn. */
  function typesNamedBy(type, found = new Map()) {
    const members = type.isUnionType() ? type.getTypes() : [type];
    for (const property of members.flatMap((member) => checker.getPropertiesOfType(member))) {
      const node = declarationOf(property);
      if (node) typesIn(node, found);
    }
    return found;
  }
  function typesIn(node, found) {
    eachReference(node, (reference) => {
      const { symbol, declaration } = aliasOf(reference);
      if (!declaration || found.has(symbol.name)) return;
      const isInterface = declaration.kind === SyntaxKind.InterfaceDeclaration;
      const isAlias = declaration.kind === SyntaxKind.TypeAliasDeclaration && !isShort(declaration.type);
      if (!isInterface && !isAlias) return;
      found.set(symbol.name, { symbol, declaration });
      typesIn(declaration, found);
    });
  }

  /** @returns {Export} */
  function describeType({ symbol, declaration }) {
    const parameters = declaration.typeParameters?.map((p) => p.name.getText()).join(', ');
    const name = parameters ? `${symbol.name}<${parameters}>` : symbol.name;
    const isObject = declaration.kind === SyntaxKind.InterfaceDeclaration || declaration.type.kind === SyntaxKind.TypeLiteral;
    return {
      name,
      says: saysOf(symbol),
      kind: 'type',
      file: declaration.getSourceFile().fileName,
      signature: isObject ? '' : written(declaration.type),
      fields: isObject ? fieldsOf(checker.getDeclaredTypeOfSymbol(symbol)) : [],
    };
  }

  function describeFunction(symbol, declaration) {
    const head = { name: symbol.name, says: saysOf(symbol) };
    const isComponent = /^[A-Z]/.test(symbol.name);
    const [first] = declaration.parameters;
    const named = new Map();
    if (!isComponent) {
      for (const parameter of declaration.parameters) if (parameter.type) typesIn(parameter.type, named);
      return { ...head, kind: 'function', signature: signatureOf(declaration, symbol.name), fields: [], types: [...named.values()].map(describeType) };
    }
    if (!first?.type) return { ...head, kind: 'component', signature: '', fields: [], types: [] };
    const type = checker.getTypeFromTypeNode(first.type);
    const types = [...typesNamedBy(type, named).values()].map(describeType);
    return { ...head, kind: 'component', signature: '', fields: fieldsOf(type, defaultsOf(first.name, declaration)), types, takesRest: takesRest(type) };
  }

  /** A type nobody wrote down; of an object, the names in it. */
  const inferred = (type) => {
    const text = checker.typeToString(type);
    return text.startsWith('{') ? `{ ${checker.getPropertiesOfType(type).map((p) => p.name).join(', ')} }` : text;
  };

  /** `name(a, b?): Answer`, without the body. */
  function signatureOf(declaration, name) {
    const parameters = declaration.parameters.map((p) => asRead(p.getText()).replace(/^\{.*?\}(?=:)/, 'options'));
    const generics = declaration.typeParameters?.map((p) => oneLine(p.getText())).join(', ');
    const answer = declaration.type?.getText() ?? inferred(checker.getReturnTypeOfSignature(checker.getSignatureFromDeclaration(declaration)));
    return `${name}${generics ? `<${generics}>` : ''}(${parameters.join(', ')}): ${oneLine(answer)}`;
  }

  /** The function a symbol is declared as, `function f()` or `const f = () => …`. */
  const functionOf = (declaration) => {
    if (declaration?.kind === SyntaxKind.FunctionDeclaration) return declaration;
    const value = declaration?.kind === SyntaxKind.VariableDeclaration ? declaration.initializer : undefined;
    return value?.parameters ? value : undefined;
  };

  return {
    /** What a module exports that can be called or drawn, in the order it is written. `file` is relative to the project. */
    exportsOf(file) {
      const source = program.getSourceFile(path.join(root, file));
      if (!source) throw new Error(`${file} is not part of ${config}`);
      const symbols = checker.getExportsOfModule(checker.getSymbolAtLocation(source));
      return symbols.flatMap((exported) => {
        const declared = declarationOf(exported);
        const symbol = declared?.kind === SyntaxKind.ExportSpecifier ? checker.getAliasedSymbol(exported) : exported;
        const declaration = declared === undefined ? undefined : declarationOf(symbol);
        const fn = functionOf(declaration);
        // What another file of the library is described by is not described again here.
        const here = declaration?.getSourceFile().fileName === source.fileName;
        return fn && here ? [{ at: declaration.getStart(), ...describeFunction(symbol, fn) }] : [];
      }).sort((a, b) => a.at - b.at);
    },
    close: () => api.close(),
  };
}
