// Build-time layout helper for playbook pages (a plugin for Astro's Markdown processor). It changes structure, never wording:
// - wraps each "## Heading" and what follows it in <section class="pb-sec pb-…">,
//   so each part of the playbook can be styled on its own;
// - splits "situation → action" rules into two spans for a scannable layout;
// - marks the Weak / Strong examples so they can be shown side by side.
// Runs on every Markdown/MDX file; files without ## headings are left as they are.

const textOf = (n) => (n.type === 'text' ? n.value : (n.children || []).map(textOf).join(''));
const el = (tagName, className, children) => ({ type: 'element', tagName, properties: { className }, children });

function kindOf(heading) {
  const t = textOf(heading).trim().toLowerCase();
  if (t.startsWith('if this happened')) return 'rules';
  if (t.startsWith('weak vs')) return 'compare';
  if (t.startsWith('don')) return 'dont';
  return 'tool';
}

function splitRule(li) {
  const i = li.children.findIndex((c) => c.type === 'text' && c.value.includes('→'));
  if (i === -1) return;
  const node = li.children[i];
  const at = node.value.indexOf('→');
  const before = node.value.slice(0, at).trimEnd();
  const after = node.value.slice(at + 1).trimStart();
  const ifPart = [...li.children.slice(0, i), { type: 'text', value: before }];
  const thenPart = [{ type: 'text', value: after }, ...li.children.slice(i + 1)];
  li.properties = { ...(li.properties || {}), className: ['rule'] };
  li.children = [
    el('span', ['rule__if'], ifPart),
    el('span', ['rule__arrow'], [{ type: 'text', value: ' → ' }]),
    el('span', ['rule__then'], thenPart),
  ];
}

function markCompare(section) {
  const kids = section.children;
  const label = (p) => {
    const first = (p.children || []).find((c) => !(c.type === 'text' && !c.value.trim()));
    if (!first || first.type !== 'element') return null;
    if (first.tagName === 'em') return 'note';
    if (first.tagName === 'strong') {
      const t = textOf(first).trim().toLowerCase();
      if (t.startsWith('weak')) return 'weak';
      if (t.startsWith('strong')) return 'strong';
    }
    return null;
  };
  const pair = [];
  const out = [];
  for (const n of kids) {
    const k = n.type === 'element' && n.tagName === 'p' ? label(n) : null;
    if (k) n.properties = { ...(n.properties || {}), className: [`ws`, `ws--${k}`] };
    if (k === 'weak' || k === 'strong') {
      if (!pair.length) out.push(el('div', ['ws-pair'], pair));
      pair.push(n);
    } else out.push(n);
  }
  section.children = out;
}

// Plain copy of a node, so it can be placed inside the new <section>.
function clone(n) {
  const o = { type: n.type };
  for (const k of ['tagName', 'value', 'name']) if (n[k] !== undefined) o[k] = n[k];
  if (n.properties) o.properties = { ...n.properties };
  if (n.attributes) o.attributes = n.attributes.map((a) => ({ ...a }));
  if (n.children) o.children = n.children.map(clone);
  return o;
}

function sectionFor(group) {
  const kind = kindOf(group[0]);
  const kids = group.map(clone);
  const section = el('section', ['pb-sec', `pb-${kind}`], kids);
  if (kind === 'rules' || kind === 'dont') {
    for (const list of kids) {
      if (list.type !== 'element' || list.tagName !== 'ul') continue;
      list.properties = { ...(list.properties || {}), className: [kind === 'rules' ? 'rules' : 'dont-list'] };
      if (kind === 'rules') list.children.filter((c) => c.type === 'element' && c.tagName === 'li').forEach(splitRule);
    }
  }
  if (kind === 'compare') markCompare(section);
  return section;
}

// Sätteri (Astro's Markdown/MDX processor) HTML-tree plugin.
export const playbookSections = {
  name: 'playbook-sections',
  before(root, ctx) {
    const groups = [];
    let current = null;
    for (const node of root.children) {
      if (node.type === 'element' && node.tagName === 'h2') {
        current = [node];
        groups.push(current);
        continue;
      }
      // The checklist closes the last section; imports always stay at the top level.
      if (node.type === 'mdxJsxFlowElement' && node.name === 'Checklist') current = null;
      if (current && node.type !== 'mdxjsEsm') current.push(node);
    }
    for (const group of groups) {
      ctx.replaceNode(group[0], sectionFor(group));
      group.slice(1).forEach((n) => ctx.removeNode(n));
    }
  },
};
