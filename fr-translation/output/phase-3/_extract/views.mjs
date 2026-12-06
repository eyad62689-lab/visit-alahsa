// Arabic text of the .astro views: the `ar` block of each `const X = localize(lang, {…})`, and the Arabic
// string literals written inline (ternaries such as `ar ? '…' : …`, Arabic-only consts).
// Keys:  <View>.<path>            leaf of the ar block of `const C = localize(…)`
//        <View>.<X>.<path>        leaf of the ar block of another localize const X
//        <path>.v0, .v1 …         the Arabic literals of an expression leaf, in source order (kind === 'x' ? 'مقهى' : …)
//        <View>@<const>[.<prop>]  inline literal, by the const statement (and object property) it sits in
//        <View>@markup.<n>        literal inside the page markup
// A template literal is given with its ${…} parts replaced by {x1}, {x2} … (the expressions are listed per key);
// one whose ${…} parts themselves carry Arabic is kept raw and marked composite.
import {
  readRepo, readValue, readQuoted, readTemplate, leaves, at, hasAr, isUrdu,
} from './lib.mjs';

const AR_ANY = /[،؛؟ء-ي]/;
const LATIN_ONLY = (s) => !/[^\u0000-ɏ -⁯ ←-⇿↗·]/.test(s) && /[A-Za-z]/.test(s);

/** `{ tpl }` → text with {xN}; returns { text, exprs, composite } */
export function templateText(v) {
  if (typeof v === 'string') return { text: v, exprs: {}, composite: false };
  const raw = v.tpl;
  const exprs = {};
  let n = 0, composite = false, out = '', i = 0;
  while (i < raw.length) {
    if (raw[i] === '\\') { out += raw[i + 1]; i += 2; continue; }
    if (raw[i] === '$' && raw[i + 1] === '{') {
      let j = i + 2, depth = 1;
      while (j < raw.length && depth > 0) {
        const c = raw[j];
        if (c === "'" || c === '"') { j = readQuoted(raw, j).end; continue; }
        if (c === '`') { j = readTemplate(raw, j).end; continue; }
        if (c === '{') depth++;
        else if (c === '}') depth--;
        j++;
      }
      const expr = raw.slice(i + 2, j - 1);
      if (hasAr(expr)) composite = true;
      n++;
      exprs[`x${n}`] = expr.trim();
      out += `{x${n}}`;
      i = j;
      continue;
    }
    out += raw[i++];
  }
  if (composite) return { text: raw, exprs: {}, composite: true };
  return { text: out, exprs, composite: false };
}

/** string literals inside an expression source, in order (templates as { tpl }) */
function exprLiterals(src) {
  const out = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === "'" || c === '"') { const r = readQuoted(src, i); out.push(r.v); i = r.end; continue; }
    if (c === '`') { const r = readTemplate(src, i); out.push(r.v); i = r.end; continue; }
    i++;
  }
  return out;
}
const valText = (v) => (typeof v === 'string' ? v : v.tpl);

/** The object property (`name:` or `'name':`) that a literal starting right after `text` is the value of. */
function propBefore(text) {
  const m = /(?:'([^'\n]+)'|([\w$]+))\s*:\s*(?:\([^)]*\)\s*=>\s*)?$/.exec(text);
  return m ? [m[0], m[1] ?? m[2]] : null;
}

/** All `const X = localize(lang, {` calls of a view with their argument and source range. */
function localizeCalls(src) {
  const calls = [];
  const re = /const\s+([\w$]+)\s*=\s*localize\(lang,\s*/g;
  for (const m of src.matchAll(re)) {
    const r = readValue(src, m.index + m[0].length);
    calls.push({ name: m[1], arg: r.v, start: m.index, end: r.end });
  }
  return calls;
}
function resolveBlock(src, v) {
  if (v && typeof v === 'object' && 'expr' in v && /^[A-Z_][\w$]*$/.test(v.expr)) {
    const m = new RegExp(String.raw`\nconst\s+${v.expr}\b[^=]*=\s*`).exec(src);
    if (m) return readValue(src, m.index + m[0].length).v;
  }
  return v;
}

/**
 * Arabic entries of one view.
 * opts: { skipLocalize: [names], skipInline: [const names or regexes], skipPaths: [regex on leaf path] }
 * returns { entries: [{ key, ar, en, exprs, composite, line }], notes: [] }
 */
export function viewEntries(view, opts = {}) {
  const rel = `src/components/views/${view}.astro`;
  const src = readRepo(rel);
  const fmEnd = src.indexOf('\n---', 4);
  const entries = [];
  const lineOf = (i) => src.slice(0, i).split('\n').length;
  const push = (key, arV, enV, line) => {
    const a = templateText(arV);
    const okEn = typeof enV === 'string' || (enV && typeof enV === 'object' && typeof enV.tpl === 'string');
    const e = okEn ? templateText(enV) : undefined;
    entries.push({ key, ar: a.text, en: e?.text, exprs: a.exprs, enExprs: e?.exprs, composite: a.composite, line });
  };
  const calls = localizeCalls(src);
  for (const call of calls) {
    if ((opts.skipLocalize ?? []).includes(call.name)) continue;
    const arB = resolveBlock(src, call.arg.ar);
    const enB = resolveBlock(src, call.arg.en);
    const base = call.name === 'C' ? view : `${view}.${call.name}`;
    const line = lineOf(call.start);
    const walk = (node, p) => {
      if (typeof node === 'string' || (node && typeof node === 'object' && 'tpl' in node)) {
        if (!hasAr(valText(node)) || isUrdu(valText(node)) || valText(node).startsWith('/')) return;
        if ((opts.skipPaths ?? []).some((re) => re.test(p))) return;
        const enN = at(enB, p);
        push(`${base}.${p}`, node, typeof enN === 'string' || (enN && enN.tpl !== undefined) ? enN : undefined, line);
        return;
      }
      if (node && typeof node === 'object' && 'expr' in node) {
        const all = exprLiterals(node.expr);
        const idx = all.map((x, k) => (hasAr(valText(x)) && !isUrdu(valText(x)) && !valText(x).startsWith('/') ? k : -1)).filter((k) => k >= 0);
        const lits = idx.map((k) => all[k]);
        if (!lits.length || (opts.skipPaths ?? []).some((re) => re.test(p))) return;
        const enN = at(enB, p);
        const enL = enN && typeof enN === 'object' && 'expr' in enN ? exprLiterals(enN.expr) : [];
        lits.forEach((l, k) => push(`${base}.${p}.v${k}`, l, enL.length === all.length ? enL[idx[k]] : undefined, line));
        return;
      }
      if (Array.isArray(node)) { node.forEach((v, k) => walk(v, p ? `${p}.${k}` : String(k))); return; }
      if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) walk(v, p ? `${p}.${k}` : k);
    };
    walk(arB, '');
  }

  // ── inline literals (frontmatter): outside every localize call and outside comments ──
  const inCall = (i) => calls.some((c) => i >= c.start && i < c.end);
  const seen = new Map();
  let i = src.indexOf('\n', 3);
  while (i < fmEnd) {
    if (src.startsWith('//', i)) { i = src.indexOf('\n', i); continue; }
    if (src.startsWith('/*', i)) { i = src.indexOf('*/', i) + 2; continue; }
    const c = src[i];
    if (c === "'" || c === '"' || c === '`') {
      const r = c === '`' ? readTemplate(src, i) : readQuoted(src, i);
      const v = r.v, t = valText(v);
      if (!inCall(i) && hasAr(t) && !isUrdu(t) && !t.startsWith('/') && !/Error\(\s*$/.test(src.slice(Math.max(0, i - 20), i))
        && !/addressRegion:[^\n]*$/.test(src.slice(Math.max(0, i - 120), i))) {
        const before = src.slice(0, i);
        const stm = [...before.matchAll(/\n(?:export\s+)?(?:const|let)\s+([\w$]+)/g)].pop();
        const constName = stm ? stm[1] : 'top';
        // blocks of the other languages (UR, UR_HEADS, answerUr …) are never Arabic source
        const otherLang = /^(?:ZH|DE|RU|UR|TR)(?:_|$)|(?:Zh|De|Ru|Ur|Tr)$|_(?:ZH|DE|RU|UR|TR)$/.test(constName);
        if (!otherLang && !(opts.skipInline ?? []).some((s) => (s instanceof RegExp ? s.test(constName) : s === constName))) {
          const tail = src.slice(stm ? stm.index : 0, i);
          const pm = propBefore(tail);
          let key = `${view}@${constName}${pm ? `.${pm[1]}` : ''}`;
          const n = (seen.get(key) ?? 0) + 1;
          seen.set(key, n);
          if (n > 1) key += `.${n}`;
          // English counterpart (reference only): the same property's last Latin literal in the statement,
          // the last Latin literal of the statement, or the paired <name>En const
          const stmEndRe = /\n(?:export\s+)?(?:const|let|function|type|interface)\s/g;
          stmEndRe.lastIndex = r.end;
          const se = stmEndRe.exec(src);
          const stmt = src.slice(stm ? stm.index : 0, se ? se.index : fmEnd);
          let en;
          if (/Ar$/.test(constName)) {
            const m2 = new RegExp(String.raw`\nconst\s+${constName.replace(/Ar$/, 'En')}\s*=\s*`).exec(src);
            if (m2) en = readValue(src, m2.index + m2[0].length).v;
          }
          if (en === undefined) {
            const lits = [];
            let j = 0;
            while (j < stmt.length) {
              const ch = stmt[j];
              if (stmt.startsWith('//', j)) { const e = stmt.indexOf('\n', j); j = e < 0 ? stmt.length : e; continue; }
              if (stmt.startsWith('/*', j)) { const e = stmt.indexOf('*/', j); j = e < 0 ? stmt.length : e + 2; continue; }
              if (ch === "'" || ch === '"' || ch === '`') {
                const rr = ch === '`' ? readTemplate(stmt, j) : readQuoted(stmt, j);
                const pre = propBefore(stmt.slice(Math.max(0, j - 60), j));
                const isKey = /^\s*:/.test(stmt.slice(rr.end, rr.end + 5));
                const enBranch = /(?:lang === 'en'|En)\s*\?\s*$/.test(stmt.slice(Math.max(0, j - 40), j));
                lits.push({ v: rr.v, prop: pre?.[1], isKey, enBranch });
                j = rr.end; continue;
              }
              j++;
            }
            const latin = lits.filter((x) => !x.isKey && !/^[a-z]{2}$/.test(valText(x.v)) && LATIN_ONLY(valText(x.v)) && !valText(x.v).startsWith('/'));
            const byProp = pm ? latin.filter((x) => x.prop === pm[1]) : latin;
            const cand = byProp.some((x) => x.enBranch) ? byProp.filter((x) => x.enBranch) : byProp;
            en = cand.length ? cand[cand.length - 1].v : undefined;
          }
          push(key, v, en, lineOf(i));
        }
      }
      i = r.end;
      continue;
    }
    i++;
  }
  // ── markup: quoted Arabic literals in {…} expressions (comments skipped) ──
  const markup = src.slice(fmEnd + 4).replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length)).replace(/\{\/\*[\s\S]*?\*\/\}/g, (m) => ' '.repeat(m.length));
  let mk = 0;
  const scriptRanges = [...markup.matchAll(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g)].map((m) => [m.index, m.index + m[0].length]);
  for (const m of markup.matchAll(/'([^'\n]*)'|"([^"\n]*)"/g)) {
    const t = m[1] ?? m[2];
    if (!hasAr(t) || isUrdu(t) || t.startsWith('/')) continue;
    if (scriptRanges.some(([a, b]) => m.index >= a && m.index < b)) continue;
    const after = markup.slice(m.index + m[0].length, m.index + m[0].length + 200);
    const enM = /^\s*:\s*'([^'\n]*)'|^\s*:\s*"([^"\n]*)"/.exec(after);
    push(`${view}@markup.${mk++}`, t, enM ? (enM[1] ?? enM[2]) : undefined, lineOf(fmEnd + 4 + m.index));
  }
  return { rel, entries };
}
