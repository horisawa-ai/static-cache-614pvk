(()=>{// busca do app. Modulo puro (sem tela), para testar no node: node inicio/src/busca.teste.mjs
//   const B = prepara(window.PA_BUSCA);  B.procura('k alto') -> {itens:[...], parecidos:[...], perto:['...'], queixa:{n, itens}|null}
// Cada item volta como veio do indice (t titulo, c caminho, u endereco, tp tipo, g assunto, im imagem).
const SOLTAS = new Set('de do da dos das em no na nos nas com o a os as e um uma para por que'.split(' '));
// tira acento, caixa e pontuacao. K+ vira potassio
const limpa = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/\bk\s?\+/g, ' potassio ').replace(/\bna\s?\+/g, ' sodio ').replace(/\bca\s?(2\+|\+\+?)/g, ' calcio ').replace(/[^a-z0-9₀-₉]+/g, ' ').trim();
const palavras = s => { const L = limpa(s).split(' ').filter(Boolean), u = L.filter(p => !SOLTAS.has(p)); return u.length ? u : L; };
// uma letra de diferenca: troca, falta, sobra ou duas trocadas de lugar
function quase(a, b) {
  const d = a.length - b.length; if (d > 1 || d < -1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++;
  if (d === 1) return a.slice(i + 1) === b.slice(i); if (d === -1) return a.slice(i) === b.slice(i + 1);
  return a.slice(i + 1) === b.slice(i + 1) || a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
}
const pares = s => { const o = new Set(), t = ` ${s} `; for (let i = 0; i < t.length - 1; i++) o.add(t.slice(i, i + 2)); return o; };

function prepara({ itens, equivale = [], queixas = [], fundo = '' }) {
  // campos: 0 titulo, 1 outros nomes, 2 caminho, 3 palavra do meio do texto. vocabulario: palavra -> [item, campo, item, campo...]
  const V = new Map(), T = itens.map(x => ' ' + palavras(x.t).join(' ') + ' '), X = itens.map(x => (x.tp === 'd' ? String(x.x || '').split(' · ') : [x.x || '']).map(s => ' ' + palavras(s).join(' ') + ' ')), C = itens.map(x => ' ' + palavras(x.c).join(' ') + ' ');
  const poe = (p, i, f) => { let L = V.get(p); if (!L) V.set(p, L = []); if (L.at(-2) !== i || L.at(-1) !== f) L.push(i, f); };
  itens.forEach((x, i) => { for (const p of T[i].trim().split(' ')) poe(p, i, 0); for (const s of X[i]) for (const p of s.trim().split(' ')) p && poe(p, i, 1); for (const p of C[i].trim().split(' ')) p && poe(p, i, 2); });
  const ESCRITA = new Map(); for (const s of fundo ? fundo.split('|') : []) { const [w, ...L] = s.split(' '), z = limpa(w); ESCRITA.set(z, w); for (const i of L) poe(z, +i, 3); }
  const QX = queixas.map(q => ({ ...q, t: q.t.map(t => palavras(t).join(' ')) }));
  const LV = [...V.keys()], EQ = equivale.map(g => [...new Set(g.map(t => palavras(t).join(' ')).filter(Boolean))]), SIGLA = new Set(EQ.flat().filter(t => t.length < 4));
  const memo = new Map();
  // palavra digitada -> palavras do indice, com o quanto vale. Errinho so conta se nao houver a palavra certa
  function acha(p) {
    if (memo.has(p)) return memo.get(p); const o = new Map(); if (V.has(p)) o.set(p, 1);
    const curta = p.length < 3 || p.length === 3 && (V.has(p) || SIGLA.has(p));
    if (!curta) for (const v of LV) if (v !== p && v.startsWith(p)) o.set(v, v.length - p.length < 3 ? .85 : .7);
    // o que so existe como apelido escrito errado ('infato') tambem procura a palavra certa
    const so = L => L && !L.some((f, a) => a % 2 && f !== 1); if (p.length > 4 && (!o.size || o.size === 1 && so(V.get(p)))) for (const v of LV) if (v !== p && v.length > 3 && quase(p, v)) o.set(v, .6);
    // erro de digitacao no comeco de uma palavra comprida ainda sendo escrita
    if (!o.size && p.length > 5) for (const v of LV) if (v.length > p.length && (quase(p, v.slice(0, p.length)) || quase(p, v.slice(0, p.length - 1)))) o.set(v, .45);
    if (memo.size > 400) memo.clear(); memo.set(p, o); return o;
  }
  // outros jeitos de dizer a mesma coisa: 'k alto' tambem procura 'potassio alto'
  function jeitos(ps) {
    const q = ps.join(' '), o = new Map([[q, 1]]), direto = T.some(t => t.startsWith(' ' + q)); // ha titulo que comeca com o digitado: ele vem antes dos sinonimos
    for (const g of EQ) for (const t of g) {
      const dentro = (' ' + q + ' ').includes(` ${t} `), comeco = !dentro && q.length > 3 && t.startsWith(q); if (!dentro && !comeco) continue;
      for (const r of g) if (r !== t) { const n = (comeco ? r : (' ' + q + ' ').replace(` ${t} `, ` ${r} `)).trim(); const f = comeco ? direto ? .5 : .75 : .86; if ((o.get(n) || 0) < f) o.set(n, f); }
    }
    return [...o];
  }
  const PESO = [10, 4, 2.4, 2];
  function nota(ps, fator, melhor) {
    const n = ps.length, S = new Map(), frase = ` ${ps.join(' ')} `;
    ps.forEach((p, j) => { for (const [v, w] of acha(p)) { if (fator < 1 && w < .85) continue; // sinonimo vale inteiro: 'anti-inflamatorio' nao pode achar 'antigos'
      const L = V.get(v); for (let a = 0; a < L.length; a += 2) { let r = S.get(L[a]); if (!r) S.set(L[a], r = { p: Array(n).fill(0), t: new Set(), x: new Set(), f: new Set() }); const s = PESO[L[a + 1]] * w; if (s > r.p[j]) r.p[j] = s; if (L[a + 1] === 0) r.t.add(v); else if (L[a + 1] === 1) r.x.add(v); else if (L[a + 1] === 3) r.f.add(v); } } });
    for (const [i, r] of S) {
      const x = itens[i], k = r.p.filter(Boolean).length; let s = r.p.reduce((a, b) => a + b, 0) / n;
      if (T[i] === frase) s += 9; else if (T[i].startsWith(frase)) s += 5; else if (T[i].includes(frase)) s += 4; else if (n > 1 && k === n && X[i].some(z => z.includes(frase))) s += 3; else if (n > 1 && r.p.every(y => y >= 6)) s += 2.5;
      s += x.tp === 'm' ? (T[i].includes(frase) || X[i].some(z => z.includes(frase)) ? 6 : 0) : x.tp === 'a' ? 2.2 : x.tp === 'c' ? -1.5 : x.ver ? -.7 : /, Resumo$/.test(x.c) ? 0 : .5;
      s -= Math.min(2, T[i].length / 40); s *= fator; const a = melhor.get(i); if (!a || k / n > a.k || k / n === a.k && s > a.s) melhor.set(i, { i, k: k / n, s, t: r.t, x: r.x, f: r.f });
    }
  }
  const TIT = [...new Map(itens.filter(x => x.tp !== 'd').map(x => [limpa(x.t), x.t])).entries()];
  function perto(q) { // nada achado: assuntos com o nome mais parecido
    const a = pares(limpa(q)); return TIT.map(([z, t]) => { const L = [z, ...z.split(' ').filter(w => w.length > 3)]; let m = 0; for (const w of L) { const b = pares(w); let c = 0; for (const y of a) if (b.has(y)) c++; m = Math.max(m, 2 * c / (a.size + b.size)); } return [t, m]; }).filter(x => x[1] > .34).sort((x, y) => y[1] - x[1] || x[0].length - y[0].length).slice(0, 3).map(x => x[0]);
  }
  // o motivo, quando o titulo nao mostra a palavra: 'Fala de potassio alto'
  const fala = (x, r) => { let m = '', p = 0; String(x.x || '').split(' · ').forEach((s, j) => { const c = X[r.i][j].trim().split(' ').filter(w => r.x.has(w)).length; if (c > p && s.length < 46) { p = c; m = s.replace(/[.:]$/, ''); } }); return m || [...r.f].map(w => ESCRITA.get(w))[0] || ''; };
  const corta = L => { const g = new Map(), u = new Set(), o = []; for (const r of L) { const x = itens[r.i], c = g.get(x.g) || 0, t = T[r.i] + x.g; if (c >= 3 || u.has(t)) continue; u.add(t); g.set(x.g, c + 1); o.push({ ...x, marca: [...r.t], fala: x.tp === 'd' && !r.t.size ? fala(x, r) : '' }); if (o.length === 20) break; } return o; };
  // queixa do paciente: 'falta de ar', 'dor no p', 'febre alta'. So vale quando o digitado e a queixa, o comeco dela, ou a queixa com um detalhe que nenhum titulo traz
  function queixa(ps, titulo) { const q = ps.join(' '); for (const x of QX) for (const t of x.t) { const tp = t.split(' ');
      if (q === t || q.length > 3 && t.startsWith(q) || !titulo && (` ${q} `).includes(` ${t} `) || tp.length === ps.length && tp.every((w, i) => w === ps[i] || w.length > 4 && !V.has(ps[i]) && quase(ps[i], w))) return { n: x.n, itens: x.v.map(i => ({ ...itens[i], marca: [], fala: '' })) }; } return null; }
  function procura(q) {
    const ps = palavras(q); if (!ps.length) return { itens: [], parecidos: [], perto: [], queixa: null };
    const M = new Map(); for (const [t, f] of jeitos(ps)) nota(t.split(' '), f, M);
    const L = [...M.values()].sort((a, b) => b.s - a.s || a.i - b.i), topo = L.filter(r => r.k === 1), max = topo[0]?.s || 0;
    const certos = corta(topo.filter(r => r.s > max * .36)), ja = new Set(certos.map(x => x.u));
    const parecidos = certos.length < 3 && ps.length > 1 ? corta(L.filter(r => r.k < 1 && r.k >= .5)).filter(x => !ja.has(x.u)).slice(0, 8) : [];
    const fr = ` ${ps.join(' ')} `, qx = queixa(ps, ps.length > 1 && certos.some(x => (' ' + palavras(x.t).join(' ') + ' ').includes(fr))); return { itens: certos, parecidos: qx ? [] : parecidos, perto: certos.length || parecidos.length || qx ? [] : perto(q), queixa: qx };
  }
  return { procura };
}
// parte o titulo em pedacos [texto, aceso] para destacar o que foi procurado, sem perder o acento
function acende(titulo, marca, q) {
  const ps = palavras(q); return String(titulo).split(/([\p{L}\p{N}₀-₉]+)/u).map((w, i) => { if (!(i % 2)) return [[w, false]]; const z = limpa(w); if (!marca?.includes(z)) return [[w, false]]; const p = ps.find(p => z.startsWith(p) && p.length < z.length); return p && z.length === w.length ? [[w.slice(0, p.length), true], [w.slice(p.length), false]] : [[w, true]]; }).flat().filter(x => x[0]);
}

window.PA_MB={prepara,acende,limpa}})();