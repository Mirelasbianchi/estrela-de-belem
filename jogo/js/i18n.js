// Idioma do jogo: português (original) ou inglês.
// O texto continua escrito em português no código; na hora de mostrar, `tr` troca pelo inglês
// usando o dicionário de i18n-en.js. `trDom` faz o mesmo com um pedaço da página (menus, cartões).
import { EN, EN_RX } from './i18n-en.js';

export const i18n = { lang: 'pt' };
export const isEN = () => i18n.lang === 'en';

const norm = s => s.replace(/\s+/g, ' ').trim();
const missing = new Set();
if (typeof window !== 'undefined') window.__missing = missing;

function lookup(k) {
  if (k in EN) return EN[k];
  for (const [re, f] of EN_RX) if (re.test(k)) return k.replace(re, f);
  // “citação” entre aspas
  let m = k.match(/^([“"])(.+)([”"])$/);
  if (m) { const v = lookup(m[2]); if (v !== undefined) return m[1] + v + m[3]; }
  // símbolos ou emoji antes/depois do texto (💡 ..., ... 🌟)
  m = k.match(/^([^A-Za-zÀ-ú(“"¡¿]+)(.+)$/);
  if (m) { const v = lookup(m[2]); if (v !== undefined) return m[1] + v; }
  m = k.match(/^(.+?)(\s*[^A-Za-zÀ-ú).!?”"…]+)$/);
  if (m) { const v = lookup(m[1]); if (v !== undefined) return v + m[2]; }
  return undefined;
}

export function tr(s) {
  if (i18n.lang === 'pt' || typeof s !== 'string') return s;
  const k = norm(s);
  if (!k || !/[A-Za-zÀ-ú]{2}/.test(k)) return s;
  const v = lookup(k);
  if (v === undefined) { missing.add(k); return s; }
  return s.match(/^\s*/)[0] + v + s.match(/\s*$/)[0];
}

const ATTRS = ['placeholder', 'aria-label', 'title'];
export function trDom(root) {
  if (!root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) {
    const p = n.parentElement;
    if (p && (p.tagName === 'SCRIPT' || p.tagName === 'STYLE')) continue;
    if (n.__set !== n.nodeValue) n.__pt = n.nodeValue; // o código trocou o texto: esse é o novo original
    const v = i18n.lang === 'pt' ? n.__pt : tr(n.__pt);
    if (n.nodeValue !== v) n.nodeValue = v;
    n.__set = n.nodeValue;
  }
  for (const el of root.querySelectorAll('[placeholder],[aria-label],[title]')) {
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      const cur = el.getAttribute(a), key = '__pt_' + a;
      if (el[key + '_set'] !== cur) el[key] = cur;
      const v = i18n.lang === 'pt' ? el[key] : tr(el[key]);
      el.setAttribute(a, v); el[key + '_set'] = v;
    }
  }
}
