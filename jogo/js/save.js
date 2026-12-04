// Progresso salvo no próprio aparelho (localStorage).
// v2: a jornada passou de 7 para 3 capítulos (Anunciação, Visitação, Nascimento).
import { CHAPTERS } from './chapters.js';
const KEY = 'estrela-de-belem-v2', OLD = 'estrela-de-belem-v1';
const fresh = () => ({ completed: [], stars: {}, totals: {}, pieces: [], sound: true });

// traz o progresso da versão de 7 capítulos: antigos 1, 3 e 7 viram 1, 2 e 3
function migrate(o) {
  const map = { 1: 1, 3: 2, 7: 3 }, s = fresh();
  s.sound = o.sound !== false; if (o.name) s.name = o.name;
  for (const [a, b] of Object.entries(map)) {
    if ((o.completed || []).includes(+a)) s.completed.push(b);
    if (o.stars && o.stars[a] != null) s.stars[b] = o.stars[a];
    if (o.totals && o.totals[a] != null) s.totals[b] = o.totals[a];
  }
  // capítulos jogados em ordem: só vale o que tem o anterior concluído
  s.completed = s.completed.filter(n => n === 1 || s.completed.includes(n - 1));
  for (const c of CHAPTERS) if (s.completed.includes(c.n)) s.pieces.push(...c.pieces);
  return s;
}

function load() {
  try {
    const cur = localStorage.getItem(KEY);
    if (cur) return Object.assign(fresh(), JSON.parse(cur));
    const old = localStorage.getItem(OLD);
    return old ? migrate(JSON.parse(old)) : fresh();
  } catch (e) { return fresh(); }
}
export const save = load();
export function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* modo privado: segue sem salvar */ }
}
