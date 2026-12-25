// Pulsar Academy. Uma pagina, telas pelo endereco: #area/cardiologia/doencas, #ler/coracao/infarto/confirma, #corpo/orgaos/figado, #remedio/losartana
const PA = window.PA, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const V = $('#v'), largo = matchMedia('(min-width:960px)'), calmoSis = matchMedia('(prefers-reduced-motion:reduce)');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ico = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${PA.icones[k] || PA.icones.lista}</svg>`;
const simples = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const maiuscula = s => s ? s[0].toUpperCase() + s.slice(1) : s, grupoDe = a => PA.areas[a]?.g || '';
const guarda = {
  le(k, p) { try { return JSON.parse(localStorage.getItem('pn.' + k)) ?? p } catch { return p } },
  poe(k, v) { try { localStorage.setItem('pn.' + k, JSON.stringify(v)) } catch { } }
};
const carregados = {}, carrega = f => carregados[f] ??= new Promise((ok, nao) => { const s = document.createElement('script'); s.src = 'd/' + f + '.js'; s.onload = ok; s.onerror = () => { delete carregados[f]; s.remove(); nao() }; document.head.append(s) });
const textos = {}; window.PA_TEXTO = d => textos[d.id] = d;
const A = i => PA.ass[i], pronto = i => A(i)?.[3] > 0;
const calmo = () => calmoSis.matches || guarda.le('ajustes', {}).calmo;
const AULAS = 'aulas/'; // onde moram as aulas animadas

/* ---------- ajustes ---------- */
const LETRAS = [['Menor', 15.5], ['Normal', 17], ['Maior', 19], ['Máxima', 21.5]];
function aplica() { const a = guarda.le('ajustes', {}); document.documentElement.style.setProperty('--ler', LETRAS[a.letra ?? 1][1] + 'px'); document.documentElement.classList.toggle('calmo', !!a.calmo) }

/* ---------- pecas que se repetem ---------- */
const volta = (para, nome) => `<a class="volta" href="#${para}" data-volta>${ico('volta')}<span>${esc(antesDaqui() || nome)}</span></a>`;
const linha = (id, de) => { const a = A(id); return a ? `<li><a class="lin ${a[3] ? '' : 'breve'}" href="#ler/${id}"><span>${esc(a[0])}${de && a[2] !== de ? ` <em>em ${esc(PA.areas[a[2]]?.n || '')}</em>` : ''}</span><small>${esc(a[1])}</small></a></li>` : '' };
const alfa = L => [...L].sort((x, y) => A(x)[0].localeCompare(A(y)[0], 'pt'));
let nB = 0; const sanfona = (nome, dentro, on, cls = '') => { const i = ++nB; if (on === true && !cls && largo.matches) return `<div class="bloco fixo on"><h3>${esc(nome)}</h3><div class="dobra"><div>${dentro}</div></div></div>`; return `<div class="bloco ${cls} ${on ? 'on' : ''}"><button aria-expanded="${!!on}" aria-controls="d${i}">${esc(nome)}${ico('abre')}</button><div class="dobra" id="d${i}"><div>${dentro}</div></div></div>` };
const troca = (L, k, r) => `<div class="troca" role="group" aria-label="${r}" style="--n:${L.length};--k:${k}">${L.map((x, i) => `<button aria-pressed="${i === k}">${esc(x)}</button>`).join('')}</div>`;

/* ---------- inicio ---------- */
const FERR = ['queixas', 'remedios', 'exames', 'eletro', 'exame-fisico', 'questoes'];
function inicio() {
  const u = guarda.le('lidos', []).find(x => A(x.id)), id = u?.id || 'coracao/infarto', a = A(id), im = a[5];
  return {
    cls: 'noini', nav: 'ini', t: 'Início',
    h: `<div class="ini"><h1 class="fora">Pulsar Academy</h1><a class="marca" href="#inicio">Pulsar <i>Academy</i></a>
      <a class="figura" id="fig" href="#corpo" aria-label="Abrir o corpo"><img class="base" src="img/busto.webp" alt="" width="1024" height="1536"><img class="lupa" src="img/busto.webp" alt="" width="1024" height="1536"></a><span class="rotulo" id="rot" aria-hidden="true"></span>
      <div class="mesa"><button class="campo" data-busca>${ico('busca')}Doença, remédio ou exame</button>
      <a class="segue" href="#ler/${id}${u?.p ? '/' + u.p : ''}" data-g="${grupoDe(a[2])}">${im ? `<img src="img/${im[0]}.webp" alt="" width="72" height="72">` : `<i class="pal">${ico(a[2])}</i>`}<span>${u ? (u.p ? 'Você parou em ' + esc(PARTE[u.p]) : 'Continue de onde parou') : 'Comece por aqui'}<b>${esc(a[0])}</b></span>${ico('vai')}</a>
      <nav class="ferr" aria-label="Atalhos">${FERR.map(k => `<a href="#${k === 'questoes' ? k : 'area/' + k}">${ico(k)}${k === 'questoes' ? 'Questões' : esc(PA.areas[k].n)}</a>`).join('')}</nav></div></div>`,
    async vivo() { // no site, o orgao debaixo do mouse acende
      if (!largo.matches) return; await carrega('corpo'); const fig = $('#fig'), rot = $('#rot'); if (!fig) return; const lupa = $('.lupa', fig), E = 760 / 1024; let at = null;
      const L = PA_CORPO.est.orgaos.map(s => ({ ...s, p: s.p.map(([x, y, r]) => [(x - 509) / .545 + 511, (y - 2) / .545, r / .545]) }));
      const onde = e => { const b = fig.getBoundingClientRect(), x = (e.clientX - b.left) / E, y = (e.clientY - b.top - 10) / E; let m = null, d = 1.2; for (const s of L) for (const [a, c, r] of s.p) { const k = Math.hypot(x - a, y - c) / r; if (k < d) { d = k; m = s } } return m };
      fig.onpointermove = e => { if (e.pointerType !== 'mouse') return; const s = onde(e); if (s === at) return; at = s; fig.classList.toggle('mira', !!s); fig.href = s ? '#corpo/orgaos/' + s.k : '#corpo'; if (!s) return;
        lupa.style.maskImage = lupa.style.webkitMaskImage = s.p.map(([x, y, r]) => `radial-gradient(circle ${r * 2.1 * E}px at ${x * E}px ${y * E}px,#000 62%,transparent)`).join(',');
        const p = s.p[0]; rot.textContent = s.n; rot.style.cssText = `left:${fig.offsetLeft + p[0] * E}px;top:${fig.offsetTop + p[1] * E - p[2] * E * 1.5 - 44}px` };
      fig.onpointerleave = () => { at = null; fig.classList.remove('mira'); fig.href = '#corpo' };
    }
  };
}

/* ---------- areas ---------- */
const areas = () => ({ nav: 'areas', t: 'Áreas', h: `<div class="pag"><h1 class="tit">Áreas</h1></div><nav class="lista-orgaos" aria-label="Áreas com órgão">${['cardiologia','pneumologia','neurologia','nefrologia','gastroenterologia','ginecologia'].map(k => `<a href="#area/${k}"><img src="img/${PECA[k][0]}.webp" alt="">${esc(PA.areas[k].n)}</a>`).join('')}</nav><div class="familias">${PA.grupos.map(g => `<section class="familia" data-g="${g.id}"><h2>${esc(g.n)}</h2><ul>${g.a.map(k => `<li><a href="#area/${k}">${ico(k)}<span>${esc(PA.areas[k].n)}<small>${esc(PA.areas[k].r)}</small></span></a></li>`).join('')}</ul></section>`).join('')}</div>` });
// a peca solta da capa: arquivo, largura em px no celular, deslocamento da direita e do alto
const PECA = { cardiologia: ['coracao', 122, 24, 14], hepatologia: ['peca/figado', 156, 18, 10], pneumologia: ['peca/pulmao', 142, 22, 16], neurologia: ['peca/cerebro', 176, 8, 28], psiquiatria: ['peca/cerebro', 176, 8, 28], gastroenterologia: ['peca/estomago', 122, 22, 4], nefrologia: ['peca/rim', 122, 30, 14], urologia: ['peca/bexiga', 136, 22, 18], ginecologia: ['peca/utero', 166, 14, 12], obstetricia: ['peca/utero', 166, 14, 12], oftalmologia: ['peca/olho', 150, 0, 24], hematologia: ['peca/hemacia', 138, 20, 28], infectologia: ['peca/virus', 150, 12, 22], microbiologia: ['peca/bacilo', 134, 18, 12], ortopedia: ['peca/ossos', 116, 30, -8], vascular: ['peca/vasos', 112, 34, -8] };
const ABREV = { perioperatorio: 'Antes e depois' };
// uma parte da area: blocos prontos, atalhos para outras areas e, no fim, o que ainda vem
function parte(k, s, tudo) {
  const bl = s.b.map(([n, L]) => [n, (s.id === 'base' ? x => x : alfa)(L.filter(pronto))]).filter(b => b[1].length), at = alfa(s.t.filter(pronto)), br = s.b.map(([n, L]) => [n, alfa(L.filter(i => !pronto(i)))]).filter(b => b[1].length), brt = br.length ? [] : alfa(s.t.filter(i => !pronto(i)));
  const ul = L => `<ul>${L.map(i => linha(i, k)).join('')}</ul>`; let h = ''; const n = bl.length + (at.length ? 1 : 0);
  if (n === 1 && at.length) h += `<div class="soltos">${ul(at)}</div>`;
  else if (n === 1) h += (bl[0][0] ? `<h3 class="sub">${esc(bl[0][0])}</h3>` : '') + `<div class="soltos">${ul(bl[0][1])}</div>`;
  else if (n) h += `<div class="colunas">${bl.map(([n, L]) => sanfona(n || s.n, ul(L), tudo)).join('')}${at.length ? sanfona('Em outras áreas', ul(at), tudo) : ''}</div>`;
  const B = br.length ? br.map(([n, L]) => (br.length > 1 && n ? `<h4>${esc(n)}</h4>` : '') + ul(L)).join('') : brt.length ? ul(brt) : '';
  if (B) h += sanfona('Em breve', B, !n, 'embreve'); return h;
}
const temAlgo = s => s.b.some(b => b[1].some(pronto)) || s.t.some(pronto);
function area(k, sec) {
  if (k === 'remedios') return remedios(sec); const R = PA.areas[k]; if (!R) return areas(); const p = PECA[k], ferr = !R.g, S = R.s, curtas = S.length > 1 && S.length <= 6 && S.every(s => (ABREV[s.id] || s.n).length <= 14);
  const modo = largo.matches || k === 'exames' || k === 'eletro' ? 'aberto' : S.length === 1 ? 'uma' : curtas ? 'troca' : 'sanfona';
  const padrao = S.find(s => s.id === 'doencas' && temAlgo(s)) || S.find(temAlgo) || S.find(s => s.id === 'doencas') || S[0]; let at = S.find(s => s.id === sec) || padrao;
  const cols = { 6: [2, 2, 2, 2, 2, 2], 5: [2, 2, 2, 3, 3], 4: [3, 3, 3, 3], 3: [2, 2, 2], 2: [3, 3] }[S.length] || [];
  const extra = s => k === 'exames' && s.id === 'imagem' ? `<h3 class="sub">Compare o normal com a doença</h3><div id="galeria" class="soltos"></div>` : '';
  return {
    nav: ferr ? 'ini' : 'areas', t: R.n, g: R.g, raiz: 'area/' + k, h: `<div class="dentro ${ferr ? 'ferramenta' : ''}" data-g="${R.g}"><header class="capa ${p ? 'compeca' : 'lisa'}">${volta(ferr ? 'inicio' : 'areas', ferr ? 'Início' : 'Áreas')}
      ${p ? `<img class="peca" src="img/${p[0]}.webp" alt="" style="--w:${p[1]}px;--r:${p[2]}px;--a:${p[3]}px">` : `<span class="emblema">${ico(k)}</span>`}<h1>${esc(R.n)}</h1><p>${esc(R.r)}</p>
      <nav aria-label="Partes da área">${S.length > 1 ? S.map(s => `<a href="#area/${k}/${s.id}" data-s="${s.id}">${esc(s.n)}</a>`).join('') : ''}</nav></header>
      <div class="miolo"><label class="filtro">${ico('busca')}<span class="fora">Buscar em ${esc(R.n)}</span><input type="search" id="fil" placeholder="Buscar em ${esc(R.n)}" autocomplete="off" enterkeyhint="search"></label><div id="achou" hidden></div>
      <div id="partes">${modo === 'troca' ? `<div class="seletor" role="tablist" aria-label="Partes de ${esc(R.n)}">${S.map((s, i) => `<button role="tab" data-s="${s.id}" style="grid-column:span ${cols[i]}">${esc(ABREV[s.id] || s.n)}</button>`).join('')}</div><section class="sec" id="uma" role="tabpanel"></section>`
        : modo === 'sanfona' ? `<div class="sec grandes">${S.map(s => sanfona(s.n, `<div class="recuo">${parte(k, s)}</div>`, s === at, 'grande')).join('')}</div>`
          : S.map(s => `<section class="sec" id="s-${s.id}">${S.length > 1 ? `<h2>${esc(s.n)}</h2>` : ''}${parte(k, s, true)}${extra(s)}</section>`).join('')}</div></div></div>`,
    async vivo() {
      const F = $('#fil'), O = $('#achou'), T = $('#partes'), todos = [...new Set(S.flatMap(s => [...s.b.flatMap(b => b[1]), ...s.t]))];
      const mostraParte = (id, foca) => { at = S.find(s => s.id === id) || at; $$('.seletor button').forEach(b => b.setAttribute('aria-selected', b.dataset.s === at.id)); $('#uma').innerHTML = parte(k, at); if (foca) { const y = T.getBoundingClientRect().top + scrollY; if (scrollY > y) scrollTo({ top: y, behavior: 'instant' }) } };
      if (modo === 'troca') { mostraParte(at.id); $('.seletor').onclick = e => { const b = e.target.closest('button'); if (b) { trocaEndereco(`area/${k}/${b.dataset.s}`); mostraParte(b.dataset.s, true) } } }
      if (sec && modo === 'aberto') requestAnimationFrame(() => $('#s-' + sec)?.scrollIntoView({ behavior: 'instant' }));
      if (sec && modo === 'sanfona') requestAnimationFrame(() => $('.grande.on')?.scrollIntoView({ behavior: 'instant', block: 'start' }));
      if (modo === 'aberto') { espia($$('#partes>.sec'), s => $$('.capa nav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.s === s.id.slice(2)))); $('.capa nav').onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); trocaEndereco(a.getAttribute('href').slice(1)); $('#s-' + a.dataset.s).scrollIntoView({ behavior: calmo() ? 'instant' : 'smooth' }) } }
      F.oninput = () => { const q = simples(F.value.trim()); T.hidden = !!q; O.hidden = !q; if (!q) return; const L = todos.filter(i => simples(A(i)[0]).includes(q)).sort((x, y) => (A(y)[3] > 0) - (A(x)[3] > 0) || simples(A(y)[0]).startsWith(q) - simples(A(x)[0]).startsWith(q) || A(x)[0].localeCompare(A(y)[0], 'pt')).slice(0, 40);
        O.innerHTML = `<div class="sec">${L.length ? `<div class="soltos"><ul>${L.map(i => linha(i, k)).join('')}</ul></div>` : `<p class="vazio">Nada com esse nome em ${esc(R.n)}.</p>`}<button class="lig" data-busca="${esc(F.value.trim())}">${ico('busca')}Buscar no app inteiro</button></div>` };
      const G = $('#galeria'); if (G) { await carrega('exames'); if (G.isConnected) G.innerHTML = `<ul>${Object.entries(PA_EX.l).sort((x, y) => x[1].k.localeCompare(y[1].k, 'pt') || x[1].t.localeCompare(y[1].t, 'pt')).map(([i, x]) => `<li><a class="lin" href="#exame/${i}"><span>${esc(x.t)} <em>${esc(x.k)}</em></span><small>${esc(x.h)}</small></a></li>`).join('')}</ul>` }
    }
  };
}
let olho; // no site, a parte que esta na tela acende na capa
function espia(L, f) { let at; const ve = () => { let m = L[0]; for (const s of L) if (s.getBoundingClientRect().top < innerHeight * .38) m = s; if (scrollY > 40 && scrollY + innerHeight > document.documentElement.scrollHeight - 8) m = L.at(-1); if (m && m !== at) f(at = m) }; addEventListener('scroll', olho = ve, { passive: true }); ve() }

/* ---------- ler ---------- */
const PARTE = { oque: 'O que é', funciona: 'Como funciona', errado: 'O que dá errado', sente: 'O que o paciente sente', confirma: 'Como confirmar', trata: 'Como tratar', confunde: 'Não confunda', teste: 'Questões' };
const semRef = s => String(s ?? '').replace(/ ?\[\[[^\]]+\]\]/g, '');
// a palavra de antes e o ponto de depois andam junto com o numero, para ele nunca ficar sozinho na linha
const refs = (s, D) => String(s).replace(/([^\s<>]*) ?\[\[([^\]]+)\]\]([.,;:)]*)/g, (_, ant, r, dep) => { const L = r.split(',').map(x => x.trim()).filter(x => D.num[x]).sort((a, b) => D.num[a] - D.num[b]); return L.length ? `<span class="junto">${ant}<button class="rf" data-r="${L.join(' ')}" aria-label="Referência ${L.map(x => D.num[x]).join(' e ')}">${L.map(x => D.num[x]).join(',')}</button>${dep}</span>` : ant + dep });
function bloco(b, D) {
  const R = s => refs(s, D); if (typeof b === 'string') return `<p>${R(b)}</p>`;
  if (b.h) return `<h3>${R(b.h)}</h3>`;
  if (b.li) return `<ul class="pt">${b.li.map(x => `<li>${R(x)}</li>`).join('')}</ul>`;
  if (b.ol) return `<ol class="nu">${b.ol.map(x => `<li>${R(x)}</li>`).join('')}</ol>`;
  if (b.alerta) return `<aside class="nota perigo">${ico('alerta')}<div>${R(b.alerta)}</div></aside>`;
  if (b.cai) return `<aside class="nota">${ico('prova')}<div><strong>Cai em prova</strong>${R(b.cai)}</div></aside>`;
  if (b.br) return `<aside class="nota neutra">${ico('brasil')}<div><strong>No Brasil</strong>${R(b.br)}</div></aside>`;
  if (b.liga) return A(b.liga) ? `<a class="lig" href="#ler/${b.liga}"><span>${esc(b.n)}</span>${ico('vai')}</a>` : '';
  if (b.tab) { const [c, ...L] = b.tab, cap = b.n ? `<figcaption>${R(b.n)}</figcaption>` : '', g = c.length > 2; return `<figure class="tab ${g ? 'larga' : ''}"><table><thead><tr>${c.map(x => `<th scope="col">${R(x)}</th>`).join('')}</tr></thead><tbody>${L.map(l => `<tr>${l.map(x => `<td>${R(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>${g ? `<div class="pilha">${L.map(l => `<div><b>${R(l[0])}</b>${l.slice(1).map((x, i) => x ? `<p><span>${R(c[i + 1])}:</span> ${R(x)}</p>` : '').join('')}</div>`).join('')}</div>` : ''}${cap}</figure>` }
  if (b.div) return `<section class="lados"><h4>${R(b.div)}</h4><dl>${b.lados.map(l => `<div><dt>${R(l.quem)}</dt><dd>${R(l.diz + (l.r && !/\[\[/.test(l.diz) ? ` [[${l.r}]]` : ''))}</dd></div>`).join('')}</dl>${b.pratica ? `<p><b>Na prática:</b> ${R(b.pratica)}</p>` : ''}</section>`;
  if (b.exame) return exame(b.exame, D.ex[b.exame]);
  if (b.ver === 'infarto.2') return onda();
  return '';
}
/* exame de imagem: o normal e a doenca no mesmo filme, com os sinais para tocar */
// dois sinais colados: o ponto fica no lugar certo e so o numero se afasta
const folgas = (P, r) => { const k = 350, H = k / r, o = P.map(p => [p[0] / 100 * k, p[1] / 100 * H]), n = o.map(p => [...p]); for (let v = 0; v < 12; v++) for (let i = 0; i < n.length; i++) for (let j = i + 1; j < n.length; j++) { const dx = n[j][0] - n[i][0], dy = n[j][1] - n[i][1], d = Math.hypot(dx, dy) || 1, f = (32 - d) / 2; if (f > 0) { n[i][0] -= dx / d * f; n[i][1] -= dy / d * f; n[j][0] += dx / d * f; n[j][1] += dy / d * f } } return n.map((p, i) => [p[0] - o[i][0], p[1] - o[i][1]].map(Math.round)) };
const filme = (id, x) => { const pts = (j, F = folgas(x.p[j], x.r)) => x.p[j].map(([a, b, n], i) => `<button class="pto" data-j="${j}" data-i="${i}" style="left:${a}%;top:${b}%;--x:${F[i][0]}px;--y:${F[i][1]}px" ${F[i][0] || F[i][1] ? 'data-fora' : ''} aria-label="${esc(n)}"><b>${i + 1}</b></button>`).join(''), li = j => `<ul class="sin" data-j="${j}" ${j ? '' : 'hidden'}>${x.p[j].map(([, , n, t], i) => `<li><button data-i="${i}"><i>${i + 1}</i><span><b>${esc(n)}</b>${esc(t)}</span></button></li>`).join('')}</ul>`;
  return `<section class="exame img" data-ex="${id}"><header><small>${esc(x.k)}</small><h4>${esc(x.h || x.t)}</h4>${troca(['Normal', x.d], 1, 'Comparar')}</header><div class="chapa"><div style="aspect-ratio:${x.r}"><img src="img/ex/${x.im[0]}.webp" alt="${esc(x.k)} normal" loading="lazy" style="opacity:0"><img src="img/ex/${x.im[1]}.webp" alt="${esc(x.k + ': ' + x.t + '. ' + x.h)}" loading="lazy">${pts(0)}${pts(1)}</div></div><p class="aviso">Imagem simulada para estudo</p>
  <p class="diz">${esc(x.x)}</p>${li(0)}${li(1)}${x.q ? `<p class="quando"><b>Quando pedir:</b> ${esc(x.q)}</p>` : ''}</section>` };
function exame(id, x) {
  if (!x) return ''; if (x.im) return window.PA_EX ? filme(id, PA_EX.l[id]) : '';
  const t = id === 'infarto-eletro-direito', si = x.s || [], alvo = ['V4R', 'DII DIII', 'V1', 'DII DIII aVF V1 V4R'];
  return `<section class="exame" data-ex="${id}"><header><h4>${esc(x.t)}</h4>${t ? troca(['Normal', 'Infarto'], 1, 'Comparar') : ''}</header>${t ? ecg() : ''}
    ${si.length ? `<ul class="sin ${t ? '' : 'lisa'}">${si.map((s, i) => { const c = `<span><b>${esc(s.n)}</b>${esc(maiuscula(s.o))}. ${esc(s.p)}</span>`; return `<li>${t ? `<button data-alvo="${alvo[i] || ''}">${c}</button>` : `<div>${c}</div>`}</li>` }).join('')}</ul>` : ''}${x.q ? `<p class="quando"><b>Quando pedir:</b> ${esc(x.q)}</p>` : ''}</section>`;
}
// tracado desenhado por formula: 1 unidade = 1 mm do papel. P, Q, R, S, T e desnivel do ST, no normal e no infarto inferior com ventriculo direito
const DER = { DII: [[1.2, -.5, 9, -1.2, 2.6, 0], [1.1, -.8, 7.5, -.6, 2.6, 2]], DIII: [[.8, -.5, 5, -1, 1.4, 0], [.8, -1.6, 6, -.4, 3.2, 3]], aVF: [[1, -.5, 7, -1, 2, 0], [.9, -1.2, 6.5, -.5, 2.8, 2.5]], V1: [[.7, 0, 2, -8, -.8, 0], [.7, 0, 1.6, -6, 1, 1]], V4R: [[.6, 0, 1.8, -4, -.6, 0], [.6, 0, 1.4, -2.2, 1.6, 1.5]] }, BASE = { DII: 15, DIII: 14, aVF: 14, V1: 10, V4R: 9 }, ALT = { DII: 20, DIII: 20, aVF: 20, V1: 20, V4R: 16 };
const sino = (t, c, w) => Math.exp(-((t - c) ** 2) / (2 * w * w)), rampa = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t) };
function traco(k, m) { const [a, b] = DER[k], y = BASE[k], v = a.map((z, i) => z + (b[i] - z) * m), rr = 20 + 8.8 * m; let d = ''; for (let t = 0; t <= 180; t += .25) { const u = ((t - 13) % rr + rr) % rr, z = u > rr - 8 ? u - rr : u, h = v[0] * sino(z, -4, .9) + v[1] * sino(z, -.95, .28) + v[2] * sino(z, 0, .42) + v[3] * sino(z, 1, .36) + v[5] * rampa(.5, 1.7, z) * (1 - rampa(6.5, 10, z)) + v[4] * sino(z, 6.6, 1.5); d += (t ? 'L' : 'M') + t.toFixed(2) + ' ' + (y - h).toFixed(2) } return d }
const ecg = () => `<div class="papel" role="img" aria-label="Eletro: supra de ST em DII, DIII, aVF, V1 e V4R, com DIII maior que DII">${Object.keys(DER).map(k => `<div data-d="${k}"><b>${k}</b><svg viewBox="0 0 90 ${ALT[k]}" aria-hidden="true"><path d="${traco(k, 1)}"/></svg></div>`).join('')}</div><p class="aviso">Traçado desenhado para estudo</p>`;
// a morte da parede anda de dentro para fora: um arco que engrossa a partir da luz
const ARCO = w => { const r = 132 + w / 2, p = a => [698 + r * Math.cos(a * Math.PI / 180), 344 + r * Math.sin(a * Math.PI / 180)].map(n => n.toFixed(1)).join(' '); return `M${p(-168)}A${r} ${r} 0 0 1 ${p(-62)}` };
const ONDA = [[0, 'Antes', 'A artéria está aberta e a parede inteira contrai.'], [46, 'Começo', 'A camada de dentro é a última a receber sangue. Ela morre primeiro.'], [112, 'Depois', 'Com a artéria ainda fechada, a morte chega à superfície.']];
const onda = () => `<figure class="quadro" data-onda><div class="onda"><img src="img/onda.webp" alt="Coração cortado ao meio, com a parede do ventrículo esquerdo em anel" loading="lazy" width="1280" height="720"><svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><filter id="macio" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter><path filter="url(#macio)" d="${ARCO(46)}" stroke-width="46"/></svg></div><div class="leg">${troca(ONDA.map(o => o[1]), 1, 'Avanço do infarto')}<p>${ONDA[1][2]}</p></div></figure>`;
const itemRef = (f, n) => `<li><span>${n}</span><div><small>${esc(f.t)}${f.y ? ', ' + f.y : ''}</small><p>${f.n}</p>${f.m ? `<em>${f.m}</em>` : ''}${f.l?.length ? `<nav>${f.l.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}${ico('fora')}</a>`).join('')}</nav>` : ''}</div></li>`;

const salvos = () => guarda.le('salvos', []);
function salva(id) { const L = salvos(), t = L.includes(id); guarda.poe('salvos', t ? L.filter(x => x !== id) : [id, ...L]); return !t }
const pares = (id, n) => { const a = A(id), S = PA.areas[a[2]].s, viz = S.flatMap(s => s.b).find(b => b[1].includes(id))?.[1] || [], L = [...viz, ...S.filter(s => s.id === 'doencas').flatMap(s => s.b.flatMap(b => b[1])), ...S.flatMap(s => [...s.b.flatMap(b => b[1]), ...s.t])]; return [...new Set(L)].filter(i => i !== id && A(i)[3] === 2).concat([...new Set(L)].filter(i => i !== id && A(i)[3] === 1)).slice(0, n) };
function ler(id, pt, ex) {
  const a = A(id); if (!a) return areas(); const R = PA.areas[a[2]], im = a[5], sal = salvos().includes(id);
  return {
    nav: grupoDe(a[2]) ? 'areas' : 'ini', t: a[0], cls: 'lendo', g: grupoDe(a[2]), raiz: 'ler/' + id, h: `<div class="leitor" data-g="${grupoDe(a[2])}"><div class="cab">${volta('area/' + a[2], R.n)}<button class="guarda" data-salva="${id}" aria-pressed="${sal}">${ico('salvo')}<span>${sal ? 'Guardado' : 'Guardar'}</span></button></div>
      <nav class="indice" id="ind" aria-label="Partes do assunto"></nav>
      <article class="artigo"><h1>${esc(a[0])}</h1><p class="lead">${esc(a[1])}</p>${a[4] ? `<button class="anima" data-aula="${esc(a[4])}">${ico('anima')}Ver a animação</button>` : ''}${im ? `<figure class="quadro abre"><img src="img/${im[0]}.webp" alt="${esc(im[1] || a[0])}" width="1280" height="720">${im[1] ? `<figcaption>${esc(im[1])}</figcaption>` : ''}</figure>` : ''}<div id="txt"></div></article>
      <aside class="margem" id="mar" aria-label="Referências desta parte"></aside></div>
      <div class="barra-ler" data-g="${grupoDe(a[2])}"><i id="reg"></i><a class="ib" href="#area/${a[2]}" data-volta aria-label="Voltar">${ico('volta')}</a><button id="onde" aria-haspopup="dialog"><span>${esc(R.n)}</span></button><button class="ib" data-salva="${id}" aria-pressed="${sal}" aria-label="Guardar para revisar">${ico('salvo')}</button></div>`,
    async vivo() {
      const X = $('#txt'), O = $('#onde'); $('.barra-ler').animate?.([{ transform: 'translateY(80px)' }, { transform: 'none' }], { duration: calmo() ? 1 : 260, easing: 'cubic-bezier(.22,.8,.24,1)' });
      if (a[3] < 2) { const L = pares(id, 5), F = FILMES[id]; O.disabled = true; if (F) await carrega('exames').catch(() => { }); if (!X.isConnected) return; X.innerHTML = `${F && window.PA_EX ? `<section class="parte"><h2>Compare o normal com a doença</h2><div class="soltos"><ul>${F.filter(k => PA_EX.l[k]).map(k => `<li><a class="lin" href="#exame/${k}"><span>${esc(PA_EX.l[k].t)}</span><small>${esc(PA_EX.l[k].h)}</small></a></li>`).join('')}</ul></div></section>` : ''}<p class="escrevendo">Este texto ainda está sendo escrito.</p>${L.length ? `<section class="parte"><h2>Estude junto</h2><div class="soltos"><ul>${L.map(i => linha(i, a[2])).join('')}</ul></div></section>` : ''}`; return }
      try { if (!textos[id]) await carrega('t/' + id.replace('/', '-')); if (Object.values(textos[id].ex).some(x => x.im)) await carrega('exames') } catch { X.innerHTML = `<p class="vazio">O texto não abriu. Confira a internet.</p><button class="bt" onclick="location.reload()">Tentar de novo</button>`; return }
      if (!location.hash.startsWith('#ler/' + id)) return; const D = textos[id], P = D.partes, reg = $('#reg'), art = $('.artigo'); D.num ||= Object.fromEntries(D.fontes.map((f, i) => [f.id, i + 1])); let at = 0;
      const lk = p => `href="#ler/${id}/${p.k}" data-parte="${p.k}"`; O.insertAdjacentHTML('beforeend', ico('sobe')); O.onclick = () => folha('Partes do assunto', `<ul class="partes">${P.map((p, i) => `<li><a class="lin" ${lk(p)} ${i === at ? 'aria-current="true"' : ''}><span>${PARTE[p.k]}</span></a></li>`).join('')}</ul>`);
      $('#ind').innerHTML = P.map(p => `<a ${lk(p)}>${PARTE[p.k]}</a>`).join('');
      const anda = () => { const h = document.documentElement, f = scrollY / Math.max(1, h.scrollHeight - innerHeight); reg.style.transform = `scaleX(${Math.min(1, (at + Math.min(1, f)) / P.length)})` };
      window.irParte = (k, ex) => { // uma parte por vez
        at = Math.max(0, P.findIndex(p => ex ? p.b.some(b => b.exame === ex) : p.k === k)); const p = P[at], pr = P[at + 1], Q = p.b.filter(b => b.q); art.classList.toggle('resto', at > 0);
        X.innerHTML = `<section class="parte" data-k="${p.k}"><h2>${PARTE[p.k]}</h2>${p.b.filter(b => !b.q).map(b => bloco(b, D)).join('')}${Q.length ? '<div id="uma"></div>' : ''}</section>${pr ? `<a class="depois" ${lk(pr)}><span>Depois<b>${PARTE[pr.k]}</b></span>${ico('vai')}</a>` : ''}<details class="fontes"><summary>Referências${ico('abre')}</summary><ol>${D.fontes.map((f, i) => itemRef(f, i + 1)).join('')}</ol></details>`;
        if (Q.length) rodaQ($('#uma'), Q.map(q => ({ s: id, ...q, x: semRef(q.x) })));
        $('span', O).textContent = PARTE[p.k]; $$('#ind a').forEach(x => x.toggleAttribute('aria-current', x.dataset.parte === p.k));
        const u = [...new Set($$('#txt .rf').flatMap(r => r.dataset.r.split(' ')))].sort((x, y) => D.num[x] - D.num[y]).slice(0, 7);
        $('#mar').innerHTML = u.length ? `<h2>Referências</h2><ul>${u.map(r => { const f = D.fontes[D.num[r] - 1]; return `<li><button data-r="${r}" class="rfm"><b>${D.num[r]}</b><span>${f.n}${f.y && !f.n.includes(f.y) ? `<small>${f.y}</small>` : ''}</span></button></li>` }).join('')}</ul>` : '';
        guarda.poe('lidos', [{ id, p: p.k }, ...guarda.le('lidos', []).filter(x => x.id !== id)].slice(0, 20)); scrollTo({ top: 0, behavior: 'instant' }); if (ex) $(`[data-ex="${ex}"]`)?.scrollIntoView({ block: 'start', behavior: 'instant' }); anda();
      };
      irParte(pt, ex); addEventListener('scroll', regua = anda, { passive: true });
    }
  };
}
let regua;
// assunto de imagem que ainda nao tem texto ja mostra os exames prontos dele
const FILMES = { 'exames/rx-torax': ['pneu', 'derrame', 'pntx', 'edema', 'enfisema', 'tb', 'massa', 'colapso', 'hiper'], 'exames/tc-torax': ['embolia', 'dissec', 'consol', 'vidro', 'enftc', 'nodulo'], 'exames/tc-cranio': ['isq', 'hemo', 'subd', 'epi', 'sah'], 'exames/imagem-abdome': ['livre', 'panc'], 'exames/imagem-ossos': ['joelho', 'punho', 'quadril', 'coluna'] };

/* ---------- folha de baixo e animacao ---------- */
const FO = $('#folha'), AU = $('#aula');
function folha(t, h) { const d = $('div', FO); d.innerHTML = `<button class="ib fx" aria-label="Fechar">${ico('fecha')}</button><h2>${esc(t)}</h2>${h}`; FO.dataset.g = document.body.dataset.g || ''; d.style.transform = ''; FO.showModal(); d.scrollTop = 0; d.focus({ preventScroll: true }) }
FO.addEventListener('click', e => { if (e.target === FO || e.target.closest('.fx,a')) FO.close() });
{ const d = $('div', FO); let y = 0, m = 0, on = false; d.addEventListener('pointerdown', e => { on = !largo.matches && d.scrollTop <= 0 && !!e.target.closest('h2,.lin,div'); y = e.clientY; m = 0 }); d.addEventListener('pointermove', e => { if (!on) return; m = Math.max(0, e.clientY - y); if (m > 8) d.style.transform = `translateY(${m}px)` }); const f = () => { if (!on) return; on = false; if (m > 90) FO.close(); d.style.transform = '' }; d.addEventListener('pointerup', f); d.addEventListener('pointercancel', f) }
// a aula traz a propria barra, com um fechar so. O daqui fica no mesmo lugar e some quando ela chega: se a rede falhar, ainda da para sair
function abreAula(u) { AU.innerHTML = `<button class="ib fx" aria-label="Voltar ao texto">${ico('fecha')}</button><iframe src="${AULAS}${esc(u)}" title="Animação" allow="autoplay;fullscreen"></iframe>`; AU.dataset.g = document.body.dataset.g || ''; AU.showModal(); const q = $('iframe', AU); q.onload = () => { try { const p = q.contentWindow.location.pathname; if (/\/materia-|\/(site2|aulas)\/(index\.html)?$/.test(p)) AU.close() } catch { } } }
addEventListener('message', e => { const q = $('iframe', AU); if (e.data?.pa === 'abriu' && q && e.source === q.contentWindow) { $('.fx', AU)?.remove(); q.focus() } });
AU.addEventListener('click', e => { if (e.target.closest('.fx')) AU.close() }); AU.addEventListener('close', () => AU.innerHTML = '');

/* ---------- remedios ---------- */
const VIA = { oral: 'pela boca', intravenosa: 'na veia', intramuscular: 'no músculo', subcutanea: 'embaixo da pele' }, FORMA = f => ({ comprimido: 'Comprimido', capsula: 'Cápsula', gotas: 'Gotas', bolsa: 'Bolsa', 'capsula-prolongada': 'Cápsula de liberação lenta', 'comprimido-prolongado': 'Comprimido de liberação lenta', 'injetavel-solucao': 'Injetável', 'injetavel-po': 'Pó para injetar', 'solucao-oral': 'Solução oral', suspensao: 'Suspensão' }[f] || maiuscula(String(f).replace(/-/g, ' ')));
const linR = r => `<li><a class="lin" href="#remedio/${r[0]}"><span>${esc(r[1])} <em>${esc(r[2])}</em></span></a></li>`;
function remedios(sec) {
  const R = PA.areas.remedios, dir = sec === 'classe' ? 1 : 0;
  return { nav: 'ini', t: 'Remédios', raiz: 'area/remedios', h: `<div class="pag estreita remed">${volta('inicio', 'Início')}<h1 class="tit">Remédios</h1><label class="filtro">${ico('busca')}<span class="fora">Nome do remédio</span><input type="search" id="fil" placeholder="Nome do remédio" autocomplete="off" enterkeyhint="search"></label><div id="achou" hidden></div>
    <div id="partes">${troca(['Por letra', 'Por classe'], dir, 'Como procurar')}<div id="lr"></div><section class="parte"><h2>Entenda os remédios</h2><div>${R.s.map(s => { const L = [...s.b.flatMap(b => b[1]), ...s.t]; return L.some(pronto) ? sanfona(s.n, `<ul>${alfa(L.filter(pronto)).map(i => linha(i, 'remedios')).join('')}</ul>`) : '' }).join('')}</div></section></div></div>`,
    async vivo() {
      await carrega('remedios'); const L = PA_REM.l, X = $('#lr'), F = $('#fil'), O = $('#achou'); if (!X) return; const pl = r => simples(r[1]).replace(/[^a-z]/g, '')[0] || 'a', LET = [...new Set(L.map(pl))].sort(); let let_ = null;
      const letra = (k, foca) => { let_ = k; X.innerHTML = `<div class="letras">${LET.map(c => `<button data-l="${c}" aria-pressed="${c === k}">${c.toUpperCase()}</button>`).join('')}</div>${k ? `<div class="soltos" id="ll"><ul>${L.filter(r => pl(r) === k).sort((a, b) => a[1].localeCompare(b[1], 'pt')).map(linR).join('')}</ul></div>` : ''}`; if (foca) $('#ll').scrollIntoView({ block: 'start', behavior: 'instant' }) };
      const classe = () => { const G = Object.entries(PA_REM.g).sort((a, b) => a[1].localeCompare(b[1], 'pt')); X.innerHTML = `<div class="classes">${G.map(([g, n]) => `<div class="bloco" data-gr="${g}"><button aria-expanded="false">${esc(n)}${ico('abre')}</button><div class="dobra"><div></div></div></div>`).join('')}</div>` };
      const poe = i => i ? classe() : letra(null); poe(dir); window.trocaRem = i => { trocaEndereco('area/remedios' + (i ? '/classe' : '')); poe(i) };
      X.onclick = e => { const b = e.target.closest('[data-l]'); if (b) return letra(b.dataset.l, true); const g = e.target.closest('[data-gr]>button'); if (g) { const D = $('.dobra>div', g.parentNode); if (!D.innerHTML) { const C = {}; for (const r of L) if (r[6] === g.parentNode.dataset.gr) (C[r[2] || 'Outros'] ||= []).push(r); D.innerHTML = Object.keys(C).sort((a, b) => a.localeCompare(b, 'pt')).map(c => `<h4>${esc(c)}</h4><ul>${C[c].sort((a, b) => a[1].localeCompare(b[1], 'pt')).map(r => `<li><a class="lin" href="#remedio/${r[0]}"><span>${esc(r[1])}</span></a></li>`).join('')}</ul>`).join('') } } };
      F.oninput = () => { const q = simples(F.value.trim()); O.hidden = !q; $('#partes').hidden = !!q; if (!q) return; const N = r => simples(r[1]), M = L.filter(r => N(r).includes(q) || r[4].some(x => simples(x).includes(q)) || q.length > 3 && simples(r[2]).includes(q)).sort((a, b) => N(b).startsWith(q) - N(a).startsWith(q) || a[8] - b[8] || a[1].localeCompare(b[1], 'pt')).slice(0, 40); O.innerHTML = M.length ? `<div class="soltos"><ul>${M.map(linR).join('')}</ul></div>` : `<p class="vazio">Nenhum remédio com esse nome.</p><button class="lig" data-busca="${esc(F.value.trim())}">${ico('busca')}Buscar no app inteiro</button>` };
    } };
}
const fichaR = r => `<dl class="ficha">${[['Classe', r[2]], ['Age em', r[3]], ['Como se dá', r[5].map(v => VIA[v] || v.replace(/-/g, ' ')).join(', ')], ['Outros nomes', r[4].join(', ')], ...r[7].slice(0, 6).map(([f, d]) => [FORMA(f), d.join(', ')])].filter(x => x[1]).map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
const remedio = k => ({ nav: 'ini', t: 'Remédio', h: `<div class="pag estreita">${volta('area/remedios', 'Remédios')}<div id="rem"></div></div>`, async vivo() {
  await carrega('remedios'); const r = PA_REM.l.find(x => x[0] === k), f = PA_REM.f[k]; if (!$('#rem')) return; if (!r) return $('#rem').innerHTML = '<p class="vazio">Remédio não encontrado.</p>'; nomeTela(r[1]);
  $('#rem').innerHTML = `<h1 class="tit">${esc(r[1])}</h1>${f ? `<p class="lead">${esc(f.f)}</p>` : ''}${f?.s.length ? `<section class="parte"><h2>Para que serve</h2><ul class="pt">${f.s.map(([t, d]) => `<li><b>${t}.</b> ${d}</li>`).join('')}</ul></section>` : ''}${f?.p.length ? `<section class="parte"><h2>Como age</h2><ol class="nu">${f.p.map(([t, d]) => `<li><b>${t}.</b> ${d}</li>`).join('')}</ol></section>` : ''}<section class="parte"><h2>Apresentação</h2><div class="painel">${fichaR(r)}</div></section>${r[9].length ? `<section class="parte"><h2>Leia sobre ele em</h2><p class="mini">Em alguns destes textos ele trata. Em outros, o texto diz quando evitar.</p><div class="soltos"><ul>${r[9].map(i => linha(i).replace('" href="#ler/' + i, `" href="#ler/${i}/trata`)).join('')}</ul></div></section>` : ''}`;
} });
const umExame = k => ({ nav: 'ini', t: 'Exame', h: `<div class="pag estreita">${volta('area/exames', 'Exames')}<div id="xx"></div></div>`, async vivo() { await carrega('exames'); const x = PA_EX.l[k]; if (!$('#xx')) return; if (x) nomeTela(x.t); $('#xx').innerHTML = x ? `<h1 class="tit">${esc(x.t)}</h1>${filme(k, x)}` : '<p class="vazio">Exame não encontrado.</p>' } });

/* ---------- questoes e revisao: volta em 1, 3, 7, 16 e 35 dias. Errou, volta amanha ---------- */
const PASSO = [1, 3, 7, 16, 35], dia = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10) };
const chave = q => { let h = 5381; for (const c of q.s + q.q) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return q.id || h.toString(36) };
function anota(q, certo) { const R = guarda.le('rev', {}), k = chave(q), r = R[k] || { c: -1, e: 0 }; r.c = certo ? Math.min(4, r.c + 1) : 0; r.v = dia(certo ? PASSO[r.c] : 1); r.u = certo ? 1 : 0; if (!certo) r.e++; r.a = PA.ass[q.s]?.[2] || ''; R[k] = r; guarda.poe('rev', R) }
let ultQ = 0; const QS = {};
const questao = q => { const id = 'q' + ++ultQ; QS[id] = q; return `<div class="q" id="${id}"><p>${esc(q.q)}</p><ul>${q.o.map((o, i) => `<li><button data-o="${i}"><i>${'ABCDE'[i]}</i><span>${esc(o)}</span></button></li>`).join('')}</ul></div>` };
function rodaQ(U, L, solta, fim) { let i = 0; const poe = foca => { if (i >= L.length && fim) { U.innerHTML = fim; return } const q = L[i % L.length]; U.innerHTML = questao(q); const c = $('.q', U); if (solta) c.dataset.solta = ''; if (L.length > 1 || fim) c.dataset.prox = ''; if (foca) { const y = U.getBoundingClientRect().top + scrollY - (largo.matches ? 110 : 20); if (scrollY > y) scrollTo({ top: y, behavior: 'instant' }) } }; U.onclick = e => { if (e.target.closest('.prox')) { i++; poe(true) } }; poe() }
function responde(b) {
  const c = b.closest('.q'), u = $('ul', c), q = QS[c.id]; if (u.classList.contains('feita')) return; u.classList.add('feita'); const i = +b.dataset.o, B = $$('button', u), ok = i === q.c;
  B[q.c].classList.add('certa'); B[q.c].insertAdjacentHTML('beforeend', ico('certo')); if (!ok) { b.classList.add('errada'); b.insertAdjacentHTML('beforeend', ico('fecha')) } B.forEach(x => x.setAttribute('aria-disabled', 'true')); anota(q, ok);
  c.insertAdjacentHTML('beforeend', `<div class="porque" role="status"><b>${ok ? 'Certo.' : `A resposta é a ${'ABCDE'[q.c]}.`}</b> ${esc(q.x)}</div>${ok ? '' : '<p class="mini">Ela volta amanhã em Revisar.</p>'}<div class="fila">${'prox' in c.dataset ? '<button class="bt prox">Próxima questão</button>' : ''}${'solta' in c.dataset && A(q.s) ? `<a class="lig" href="#ler/${q.s}"><span>Ler ${esc(A(q.s)[0])}</span>${ico('vai')}</a>` : ''}</div>`);
  const f = $('.fila', c), w = $('.porque', c); if (f.textContent && f.getBoundingClientRect().bottom - w.getBoundingClientRect().top < innerHeight - 130) f.scrollIntoView({ block: 'nearest', behavior: calmo() ? 'instant' : 'smooth' });
}
async function filaRev(so) { const R = guarda.le('rev', {}), h = dia(), K = Object.keys(R).filter(k => so === 'erros' ? R[k].u === 0 : R[k].v <= h); if (!K.length) return []; await carrega('questoes'); const T = new Map(PA_Q.map(q => [chave(q), q])); if (K.some(k => k.includes('/'))) { await carrega('perguntas-antigas').catch(() => { }); await carrega('antigo'); for (const k of K) { const p = window.PA_PERG?.[k]; if (p) T.set(k, { id: k, s: PA_ANT[p.a] || p.m + '/' + p.a, q: p.q, o: p.o, c: p.c, x: p.e }) } } return K.sort((a, b) => R[a].v < R[b].v ? -1 : 1).map(k => T.get(k)).filter(Boolean) }
const FIM = `<div class="painel fim"><h2>Acabou por hoje</h2><p>O que você errou volta amanhã. O que acertou volta mais espaçado.</p><a class="bt" href="#revisar">Voltar para Revisar</a></div>`;
function questoes(a) {
  const rev = a === 'erros' || a === 'hoje', nome = a === 'erros' ? 'Refazer as que errou' : a === 'hoje' ? 'Revisão de hoje' : a === 'todas' ? 'Todas as áreas' : PA.areas[a]?.n;
  return { nav: rev ? 'revisar' : 'ini', t: nome || 'Questões', g: grupoDe(a), h: `<div class="pag estreita" data-g="${grupoDe(a)}">${a ? volta(rev ? 'revisar' : 'questoes', rev ? 'Revisar' : 'Questões') : volta('inicio', 'Início')}<h1 class="tit ${a ? 'menor' : ''}">${esc(nome || 'Questões')}</h1><div id="qq"></div></div>`, async vivo() {
    const U = $('#qq'); if (rev) { const L = await filaRev(a); if (!U.isConnected) return; return L.length ? rodaQ(U, L, true, FIM) : void (U.innerHTML = `<p class="vazio">Nada para refazer agora.</p><a class="bt" href="#questoes">Escolher uma área</a>`) }
    await carrega('questoes'); if (!U.isConnected) return; const de = {}; for (const q of PA_Q) (de[A(q.s)?.[2]] ||= []).push(q); delete de.undefined;
    if (!a) { U.innerHTML = `<p class="lead">Escolha a área. Vem uma de cada vez, com a explicação na hora.</p><ul class="escolhe"><li><a href="#questoes/todas">${ico('refaz')}<span>Todas misturadas</span>${ico('vai')}</a></li>${Object.keys(de).sort((x, y) => PA.areas[x].n.localeCompare(PA.areas[y].n, 'pt')).map(k => `<li data-g="${grupoDe(k)}"><a href="#questoes/${k}">${ico(k)}<span>${esc(PA.areas[k].n)}</span>${ico('vai')}</a></li>`).join('')}</ul>`; return }
    const L = (a === 'todas' ? [...PA_Q] : de[a] || []).slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[L[i], L[j]] = [L[j], L[i]] } L.length ? rodaQ(U, L, true) : U.innerHTML = '<p class="vazio">As questões desta área ainda estão sendo escritas.</p>';
  } };
}
function revisar() {
  const s = salvos().filter(A), l = guarda.le('lidos', []).map(x => x.id).filter(A), R = Object.values(guarda.le('rev', {})), h = dia(), hoje = R.some(r => r.v <= h), er = R.some(r => r.u === 0), sec = (t, L, vz) => `<section class="parte"><h2>${t}</h2>${L.length ? `<div class="soltos"><ul>${L.map(i => linha(i)).join('')}</ul></div>` : `<p class="mini">${vz}</p>`}</section>`;
  return { nav: 'revisar', t: 'Revisar', h: `<div class="pag estreita revisar"><div class="titlin"><h1 class="tit">Revisar</h1><button class="ib" id="aj" aria-label="Ajustes">${ico('ajuste')}</button></div>
    <section class="painel hoje"><h2>${hoje ? 'Tem revisão para hoje' : 'Nada vence hoje'}</h2><p>${hoje ? 'As questões voltam no dia certo para você não esquecer.' : R.length ? 'Quer adiantar? Faça questões novas de qualquer área.' : 'Responda questões e elas voltam aqui no dia certo.'}</p><a class="bt" href="#questoes${hoje ? '/hoje' : ''}">${hoje ? 'Começar' : 'Fazer questões'}</a></section>
    <section class="parte"><h2>Errei</h2>${er ? `<a class="lig" href="#questoes/erros"><span>Refazer as que você errou</span>${ico('vai')}</a>` : '<p class="mini">As questões que você errar ficam aqui até acertar.</p>'}</section>${sec('Guardados', s, 'Toque no marcador de um assunto e ele aparece aqui.')}${sec('Lidos por último', l.slice(0, 6), 'O que você ler aparece aqui.')}</div>`,
    vivo() { $('#aj').onclick = ajustes } };
}
function ajustes() { const a = guarda.le('ajustes', {}); folha('Ajustes', `<h3 class="sub">Tamanho da letra</h3>${troca(LETRAS.map(x => x[0]), a.letra ?? 1, 'Tamanho da letra')}<p class="amostra">O sangue venoso chega ao coração pelo átrio direito.</p><h3 class="sub">Movimento</h3>${troca(['Como no aparelho', 'Menos'], a.calmo ? 1 : 0, 'Movimento')}`); const [L, M] = $$('.troca', FO); const muda = (c, f) => c.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const n = { ...guarda.le('ajustes', {}), ...f([...c.children].indexOf(b)) }; guarda.poe('ajustes', n); aplica() }); muda(L, i => ({ letra: i })); muda(M, i => ({ calmo: !!i })) }

/* ---------- toques ---------- */
const mist = new WeakMap(); // o tracado normal vira o do infarto, onda por onda
function mudaEcg(x, para) { const de = mist.get(x) ?? 1, t0 = performance.now(), T = calmo() ? 1 : 520; mist.set(x, para); if (!para) apagaEcg(x); const q = t => { const k = Math.min(1, (t - t0) / T), m = de + (para - de) * (1 - (1 - k) ** 3); $$('[data-d]', x).forEach(g => $('path', g).setAttribute('d', traco(g.dataset.d, m))); if (k < 1 && x.isConnected) requestAnimationFrame(q) }; requestAnimationFrame(q) }
const apagaEcg = x => { $$('.sin .on', x).forEach(y => y.classList.remove('on')); $$('[data-d]', x).forEach(g => g.className = '') };
document.addEventListener('click', e => {
  const t = e.target, h = s => t.closest(s); let b;
  if (b = h('[data-busca]')) return void abreBusca(b.dataset.busca);
  if (b = h('[data-volta]')) { if (pilha[iAt - 1]) { e.preventDefault(); history.back() } return }
  if (b = h('[data-parte]')) { e.preventDefault(); trocaEndereco(b.getAttribute('href').slice(1)); const f = () => irParte(b.dataset.parte); if (FO.open) FO.close(); return void f() }
  if (b = h('[data-salva]')) { const on = salva(b.dataset.salva); $$('[data-salva]').forEach(x => { x.setAttribute('aria-pressed', on); const s = $('span', x); if (s) s.textContent = on ? 'Guardado' : 'Guardar' }); return }
  if (b = h('[data-aula]')) return void abreAula(b.dataset.aula);
  if (b = h('.bloco>button')) { const p = b.parentNode, on = !p.classList.contains('on'); if (largo.matches && !p.matches('.embreve,[data-gr],.remed *')) return; p.classList.toggle('on', on); b.setAttribute('aria-expanded', on); return }
  if (b = h('.rf,.rfm')) { const D = textos[location.hash.split('/').slice(1, 3).join('/')], K = b.dataset.r.split(' '); return void folha(K.length > 1 ? 'Referências' : 'Referência', `<ol class="fontes solto">${K.map(k => itemRef(D.fontes[D.num[k] - 1], D.num[k])).join('')}</ol>`) }
  if (b = h('[data-o]')) return void responde(b);
  if (b = h('.troca:not(.sexo) button')) { const c = b.parentNode, i = [...c.children].indexOf(b); $$('button', c).forEach((x, j) => x.setAttribute('aria-pressed', j === i)); c.style.setProperty('--k', i); const on = c.closest('[data-onda]'), x = c.closest('.exame');
    if (on) { const p = $('path', on), w = ONDA[i][0]; p.setAttribute('stroke-width', w); p.style.d = `path("${ARCO(w)}")`; p.style.strokeWidth = w; $('.leg p', on).textContent = ONDA[i][2] } else if (x && $('.papel', x)) mudaEcg(x, i); else if (x) { const [n, d] = $$('.chapa img', x); n.style.opacity = i ? 0 : 1; d.style.opacity = i ? 1 : 0; x.classList.toggle('normal', !i); $$('.sin', x).forEach(u => u.hidden = +u.dataset.j !== i); $$('.on', x).forEach(y => y.classList.remove('on')) } else if (c.closest('.remed')) window.trocaRem?.(i); return }
  if (b = h('.pto,.exame.img .sin button')) { const x = b.closest('.exame'), j = b.dataset.j ?? b.closest('.sin').dataset.j, k = b.dataset.i, ja = b.classList.contains('on'); $$('.on', x).forEach(y => y.classList.remove('on')); if (!ja) { $(`.pto[data-j="${j}"][data-i="${k}"]`, x).classList.add('on'); const l = $(`.sin[data-j="${j}"] button[data-i="${k}"]`, x); l.classList.add('on'); (b.matches('.pto') ? l : $('.chapa', x)).scrollIntoView({ block: b.matches('.pto') ? 'nearest' : 'center', behavior: calmo() ? 'instant' : 'smooth' }) } return }
  if (b = h('[data-alvo]')) { const x = b.closest('.exame'), ja = b.classList.contains('on'); if (!mist.has(x) || mist.get(x)) { } else $$('.troca button', x)[1].click(); apagaEcg(x); if (!ja) { b.classList.add('on'); const L = b.dataset.alvo.split(' '); $$('[data-d]', x).forEach(g => g.className = L.includes(g.dataset.d) ? 'on' : 'off'); if (!largo.matches) $(`[data-d="${L[0]}"]`, x).scrollIntoView({ block: 'center', behavior: calmo() ? 'instant' : 'smooth' }) } }
});

/* ---------- busca ---------- */
const BU = $('#busca'), Q = $('#q'), RE = $('#res'), PR = $('#previa'); let motor, itens = [], sel = 0, voltaPara, abertos = new Set(), APE;
const TIPO = { a: 'Assuntos', r: 'Remédios', e: 'Exames', c: 'Corpo', m: 'Áreas' }, tipo = x => x.tp === 'm' || x.tp === 'b' ? 'm' : x.k || 'a';
const jeito = x => { const t = tipo(x); if (t === 'r') return ['remedios', '']; if (t === 'c') return ['corpo', '']; if (t === 'm') { const k = x.u.split('/')[1]; return [k, grupoDe(k)] } const a = A(x.u.split('/').slice(1, 3).join('/'))?.[2] || 'exames'; return [t === 'e' ? 'exames' : a, grupoDe(a)] };
// apelidos que a pessoa digita e o nome que esta na ficha
const IGUAL = { noradrenalina: 'norepinefrina', norepinefrina: 'norepinefrina', adrenalina: 'epinefrina', epinefrina: 'epinefrina', aas: 'acido acetilsalicilico', aspirina: 'acido acetilsalicilico', 'acido acetilsalicilico': 'acido acetilsalicilico', novalgina: 'dipirona', tylenol: 'paracetamol', lasix: 'furosemida', hctz: 'hidroclorotiazida' };
async function abreBusca(q) {
  voltaPara = document.activeElement; BU.hidden = false; document.documentElement.classList.add('trava'); $('.topo').inert = V.inert = $('.abas').inert = true; if (q) Q.value = q; Q.focus(); Q.select(); mostra();
  try { await Promise.all([carrega('busca'), carrega('motor-busca'), carrega('remedios')]) } catch { RE.innerHTML = '<p class="vazio">A busca não abriu. Confira a internet e tente de novo.</p>'; return }
  if (!motor) { motor = PA_MB.prepara(PA_B); APE = new Map(); const por = new Map(PA_B.itens.filter(x => x.k === 'r').map(x => [x.u.slice(8), x])); for (const r of PA_REM.l) for (const n of [r[1], ...r[4]]) { const s = simples(n); if (s.length > 2 && !APE.has(s)) APE.set(s, por.get(r[0])) } for (const k in IGUAL) { const x = PA_REM.l.find(r => simples(r[1]) === IGUAL[k]) || PA_REM.l.find(r => r[4].some(n => simples(n) === IGUAL[k])); if (x) APE.set(k, por.get(x[0])) } } mostra();
}
function fechaBusca() { if (BU.hidden) return; BU.hidden = true; document.documentElement.classList.remove('trava'); $('.topo').inert = V.inert = $('.abas').inert = false; voltaPara?.focus?.({ preventScroll: true }) }
const itemH = (x, q, i, mel) => { const [ic, g] = jeito(x), br = x.z && !pronto(x.g); return `<a class="it ${mel ? 'melhor' : ''} ${br ? 'breve' : ''}" href="#${x.u}" data-j="${i}" data-g="${g}">${ico(ic)}<span>${motor && q ? PA_MB.acende(x.t, x.marca, q).map(([w, on]) => on ? `<mark>${esc(w)}</mark>` : esc(w)).join('') : esc(x.t)}<small>${esc(x.apelido ? `Outro nome de ${x.apelido}` : (mel && A(x.g)?.[1]) || x.c)}${br ? ', em breve' : ''}</small></span></a>` };
function mostra() {
  const q = Q.value.trim(); $('#limpa').hidden = !q; sel = 0;
  if (!q) { const R = guarda.le('buscas', []); itens = R.length ? R : ['coracao/infarto', 'rim/lesao-aguda', 'pulmao/asma', 'coracao/dor-no-peito'].filter(A).map(i => ({ t: A(i)[0], c: PA.areas[A(i)[2]].n, u: 'ler/' + i, g: i, tp: 'a' })); RE.innerHTML = `<h2>${R.length ? 'Você abriu há pouco' : 'Para começar'}</h2>${itens.map((x, i) => itemH(x, '', i)).join('')}`; return marca(0) }
  if (!motor) { RE.innerHTML = '<p class="vazio">Abrindo a busca.</p>'; return }
  const r = motor.procura(q), s = PA_MB.limpa(q), cab = new Set(); let L = r.itens.length ? r.itens : r.parecidos; const rem = APE.get(simples(q)); if (rem) L = [{ ...rem, apelido: simples(rem.t).includes(simples(q)) ? '' : q.length < 4 ? q.toUpperCase() : q.toLowerCase() }, ...L.filter(x => x.u !== rem.u)];
  if (!rem && L.length > 1) { const nota = x => (x.z ? 0 : 2) + (PA_MB.limpa(x.t) === s ? 3 : 0); const m = Math.max(...L.slice(0, 4).map(nota)); const i = L.slice(0, 4).findIndex(x => nota(x) === m); if (L[0].z && i > 0) L.unshift(...L.splice(i, 1)) }
  L = L.filter(x => !cab.has(x.u) && cab.add(x.u)); if (!L.length) { itens = []; PR.innerHTML = ''; RE.innerHTML = `<p class="vazio">Nada com "${esc(q)}".${r.perto?.length ? ' Você quis dizer:' : ' Tente o nome da doença, do remédio ou do exame.'}</p><div class="pedras">${(r.perto || []).slice(0, 4).map(p => `<button data-perto="${esc(p)}">${esc(p)}</button>`).join('')}</div>`; return }
  const [m, ...o] = L; itens = [m]; let h = itemH(m, q, 0, true); const G = {}; for (const x of o) (G[tipo(x)] ||= []).push(x);
  for (const t of Object.keys(TIPO)) if (G[t]) { const M = G[t].sort((a, b) => (a.z || 0) - (b.z || 0)), n = abertos.has(t) ? 99 : 3; h += `<h2>${TIPO[t]}</h2>` + M.slice(0, n).map(x => itemH(x, q, itens.push(x) - 1)).join('') + (M.length > n ? `<button class="mais" data-mais="${t}">Mostrar mais</button>` : '') }
  RE.innerHTML = h; marca(0);
}
function marca(i) {
  sel = i; $$('.it', RE).forEach((a, j) => a.classList.toggle('sel', j === i && largo.matches)); const x = itens[i]; if (!x || !largo.matches) return; const [ic, g] = jeito(x), a = A(x.g), im = a?.[5]; PR.dataset.g = g;
  const r = tipo(x) === 'r' && window.PA_REM?.l.find(y => 'remedio/' + y[0] === x.u);
  PR.innerHTML = `${im ? `<img src="img/${im[0]}.webp" alt="" width="1280" height="720">` : ico(ic)}<h2>${esc(x.t)}</h2>${r ? fichaR(r) : `<p>${esc(a ? a[1] : x.tp === 'm' ? PA.areas[ic].r : x.c)}</p>`}<a class="bt" href="#${x.u}" tabindex="-1">Abrir</a>`;
}
let esp; Q.oninput = () => { clearTimeout(esp); abertos.clear(); esp = setTimeout(() => { mostra(); RE.scrollTop = 0 }, 50) };
BU.addEventListener('pointermove', e => { const a = e.target.closest('.it'); if (a && +a.dataset.j !== sel && e.pointerType === 'mouse') marca(+a.dataset.j) });
BU.addEventListener('click', e => {
  if (e.target === BU || e.target.closest('.sair')) return fechaBusca(); if (e.target.closest('#limpa')) { Q.value = ''; Q.focus(); return mostra() }
  const p = e.target.closest('[data-perto]'); if (p) { Q.value = p.dataset.perto; return mostra() } const m = e.target.closest('[data-mais]'); if (m) { abertos.add(m.dataset.mais); return mostra() }
  const a = e.target.closest('a'); if (a) { lembra(itens[a.dataset.j ?? sel]); fechaBusca() }
});
const lembra = x => x && guarda.poe('buscas', [{ t: x.t, c: x.c, u: x.u, g: x.g, tp: x.tp, k: x.k, z: x.z }, ...guarda.le('buscas', []).filter(y => y.u !== x.u)].slice(0, 6));
$('form', BU).onsubmit = e => { e.preventDefault(); if (Q.value.trim() && itens[sel]) { lembra(itens[sel]); location.hash = itens[sel].u; fechaBusca() } };
addEventListener('keydown', e => {
  if (!BU.hidden) { if (e.key === 'Escape') { e.preventDefault(); fechaBusca() } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (itens.length) { marca((sel + (e.key === 'ArrowDown' ? 1 : -1) + itens.length) % itens.length); $$('.it', RE)[sel].scrollIntoView({ block: 'nearest' }) } } return }
  if ((e.key === '/' || e.key === 'k' && (e.metaKey || e.ctrlKey)) && !e.target.closest('input,textarea') && !FO.open && !AU.open) { e.preventDefault(); abreBusca() }
});

/* ---------- rotas. O voltar da tela e o do celular levam ao mesmo lugar, na mesma altura ---------- */
let base = null, iAt = 0, trocando = false, pilha = (() => { try { return JSON.parse(sessionStorage.getItem('pn.pilha')) || [] } catch { return [] } })();
const antesDaqui = () => pilha[iAt - 1]?.t, gravaPilha = () => { try { sessionStorage.setItem('pn.pilha', JSON.stringify(pilha)) } catch { } };
const trocaEndereco = h => { history.replaceState({ i: iAt }, '', '#' + h) };
function nomeTela(t) { document.title = t + ' | Pulsar Academy'; if (pilha[iAt]) { pilha[iAt].t = t; gravaPilha() } }
function vai() {
  if (pilha[iAt] && base !== null) pilha[iAt].y = ultY; const st = history.state?.i, veio = Number.isInteger(st) && pilha[st]; if (veio) iAt = st; else { iAt = base === null ? 0 : iAt + 1; pilha.length = iAt; pilha[iAt] = {}; history.replaceState({ i: iAt }, '') }
  const h = decodeURIComponent(location.hash.slice(1)), [r, a, b, c, d] = h.split('/');
  const T = r === 'areas' ? areas() : r === 'area' ? area(a, b) : r === 'ler' ? ler(a + '/' + b, c, d) : r === 'corpo' ? telaCorpo(a, b) : r === 'remedio' ? remedio(a) : r === 'exame' ? umExame(a) : r === 'questoes' ? questoes(a) : r === 'revisar' ? revisar() : inicio();
  const raiz = T.raiz || h, y = veio ? pilha[iAt].y || 0 : 0; pilha[iAt].t = T.t; gravaPilha(); if (raiz === base && r === 'corpo' && window.irCorpo) return irCorpo(a, b); const antes = base; base = raiz; if (FO.open) FO.close(); if (AU.open) AU.close();
  const poe = () => {
    window.irParte = window.trocaRem = null; if (window.saiCorpo) { saiCorpo(); window.saiCorpo = null } removeEventListener('scroll', olho); removeEventListener('scroll', regua);
    document.body.className = T.cls || ''; document.body.dataset.g = T.g || ''; document.title = r && r !== 'inicio' ? T.t + ' | Pulsar Academy' : 'Pulsar Academy'; $('meta[name=theme-color]').content = '#ffffff';
    V.innerHTML = T.h; $$('[data-n]').forEach(x => x.dataset.n === T.nav ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')); $('.abas').style.setProperty('--aba', ['ini', 'areas', 'corpo', 'revisar'].indexOf(T.nav)); scrollTo({ top: 0, behavior: 'instant' }); const p = T.vivo?.(); if (y) { const f = () => scrollTo({ top: y, behavior: 'instant' }); f(); p?.then?.(f) } ultY = y;
  };
  if (antes !== null && document.startViewTransition && !calmo() && r !== 'corpo' && !window.daAba) document.startViewTransition(poe); else poe();
}
let ultY = 0; addEventListener('scroll', () => { ultY = scrollY }, { passive: true });
addEventListener('popstate', vai); history.scrollRestoration = 'manual';
let eraLargo = largo.matches; largo.addEventListener('change', () => { if (largo.matches !== eraLargo) { eraLargo = largo.matches; const b = base; base = null; const i = iAt; vai(); iAt = i } });

/* ---------- o que a pessoa ja tinha no app antigo ---------- */
async function importa() {
  if (guarda.le('importou', 0)) return; const v = k => { try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }, S = v('pa-salvos'), R = v('pa-rev'), J = v('pa-ajustes'), L = v('pa-ler'), O = v('pa-onde'); if (S || R || L || J || O) { await carrega('antigo'); const id = (m, k) => { const n = m + '/' + k; return A(n) ? n : A(PA_ANT[k]) ? PA_ANT[k] : null };
    const deUrl = u => { const m = /materia-([a-z]+)\/index\.html#([a-z0-9-]+)/.exec(u || ''); return m && id(m[1], m[2]) }; if (Array.isArray(S)) guarda.poe('salvos', [...new Set([...salvos(), ...S.map(x => deUrl(x.url)).filter(Boolean)])]);
    if (R) { const N = guarda.le('rev', {}); for (const k in R) N[k] ||= { c: R[k].caixa | 0, v: R[k].vence, e: R[k].erros | 0, u: R[k].ult ? 1 : 0 }; guarda.poe('rev', N) } if (J) guarda.poe('ajustes', { letra: Math.min(3, (J.letra | 0) + 1), calmo: J.movimento === 'menos' });
    if (L) { const N = Object.entries(L).flatMap(([m, X]) => Object.entries(X || {}).map(([k, x]) => ({ id: id(m, k), u: x?.u || 0 }))).filter(x => x.id).sort((a, b) => b.u - a.u).map(x => ({ id: x.id })); const d = O && deUrl(O.url); guarda.poe('lidos', [...guarda.le('lidos', []), ...(d ? [{ id: d }] : []), ...N].filter((x, i, T) => T.findIndex(y => y.id === x.id) === i).slice(0, 20)) } aplica() } guarda.poe('importou', 1);
}
$$('svg[data-i]').forEach(s => { s.setAttribute('viewBox', '0 0 24 24'); s.innerHTML = PA.icones[s.dataset.i] }); aplica(); importa().then(() => { if (base === '' || base === 'revisar') { const b = base; base = null; vai(); base = b } }).catch(() => { });
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => setTimeout(() => r.active?.postMessage('guarda'), 4000)).catch(() => { }));
