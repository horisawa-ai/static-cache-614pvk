/* Barra de baixo de vidro líquido.
   Original: Liquid Glass Tab Bar, de @pedro21062014, https://21st.dev/@pedro21062014/components/liquid-glass-tab-bar
   Mantido igual: molas (540/31 no dedo, 280/20.5 solto; sobe 420/23, desce 280/22), esticar com a velocidade (.28 e .14), lente 16% maior,
   resistência na ponta (14 px), recorte da camada de baixo na forma exata da gota, 210 ms de voo no toque, camadas de brilho.
   Mudou: 4 itens, links de verdade no lugar de abas, cor do app, letra do app. */
(() => {
  const nav = document.querySelector('.abas'), L = [...nav.querySelectorAll('a')], N = L.length;
  const miolo = L.map(a => `<span>${a.innerHTML}</span>`).join('');
  nav.innerHTML = '<div class="vd-base" aria-hidden="true"><i></i></div><div class="vd-fundo"></div><div class="vd-gota" aria-hidden="true"><b class="vd-rep"></b><div class="vd-cor">' + miolo + '</div><div class="vd-casca"><i></i><i class="vd-prisma"></i></div></div>';
  const fundo = nav.querySelector('.vd-fundo'), gota = nav.querySelector('.vd-gota'), rep = nav.querySelector('.vd-rep'), cor = nav.querySelector('.vd-cor'), casca = nav.querySelector('.vd-casca');
  fundo.append(...L);
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches || document.documentElement.classList.contains('calmo');
  const p = { x: 0, vx: 0, tx: 0, l: 0, vl: 0, tl: 0, mao: false, foi: false, W: 0, H: 64, s: 0 }, PAD = 5; let raf = 0, antes = 0, volta = 0, g = {};
  const meio = i => PAD + (i + .5) * p.s, atual = () => Math.max(0, L.findIndex(a => a.hasAttribute('aria-current')));
  const f = (n, c = 2) => n.toFixed(c);
  function mede() { const W = nav.offsetWidth; if (!W) return false; p.W = W; p.H = nav.offsetHeight || 64; p.s = (W - PAD * 2) / N; return true }
  function pinta(cx, vx, l) {
    const { W, H, s } = p, k = Math.max(0, Math.min(1.18, l)), v = Math.max(0, Math.min(1, l)), n = calmo() ? 0 : Math.min(1, Math.abs(vx) / 1150);
    const w = (s + 24 * k) * (1 + n * .28 * v), h = Math.max(H - 8, (H - 8 + 26 * k) * (1 - n * .14 * v)), bx = cx - w / 2, by = H / 2 - h / 2;
    gota.style.cssText = `opacity:1;width:${f(w)}px;height:${f(h)}px;transform:translate3d(${f(bx)}px,${f(by)}px,0)`;
    rep.style.opacity = f(Math.max(0, 1 - v * 1.9), 3); casca.style.opacity = f(Math.min(1, v * 1.25), 3);
    const m = calmo() ? 1 : 1 + .16 * v; cor.style.cssText = `width:${f(W)}px;height:${f(H)}px;transform:translate3d(${f(w / 2 - cx * m)}px,${f(h / 2 - H / 2 * m)}px,0) scale(${f(m, 4)})`;
    const r = Math.max(0, Math.min(w, h) / 2 - .05), a = bx + r, b = Math.max(a, bx + w - r), y = by + h;
    fundo.style.clipPath = `path(evenodd,"M -120 -120 H ${f(W + 120, 1)} V ${f(H + 120, 1)} H -120 Z M ${f(a)} ${f(by)} H ${f(b)} A ${f(r)} ${f(r)} 0 0 1 ${f(b)} ${f(y)} H ${f(a)} A ${f(r)} ${f(r)} 0 0 1 ${f(a)} ${f(by)} Z")`;
  }
  function passo(t) {
    const dt = Math.min(.032, Math.max(.001, (t - antes) / 1000)); antes = t;
    p.vx += ((p.tx - p.x) * (p.mao ? 540 : 280) - p.vx * (p.mao ? 31 : 20.5)) * dt; p.x += p.vx * dt;
    const sobe = p.tl > p.l; p.vl += ((p.tl - p.l) * (sobe ? 420 : 280) - p.vl * (sobe ? 23 : 22)) * dt; p.l += p.vl * dt; if (p.l < 0) p.l = 0;
    pinta(p.x, p.vx, p.l);
    if (!p.mao && Math.abs(p.tx - p.x) < .06 && Math.abs(p.vx) < .35 && Math.abs(p.tl - p.l) < .002 && Math.abs(p.vl) < .015) { p.x = p.tx; p.vx = 0; p.l = p.tl; p.vl = 0; pinta(p.x, 0, p.l); raf = 0; return }
    raf = requestAnimationFrame(passo);
  }
  const anda = () => { if (calmo() && !p.mao) { p.x = p.tx; p.vx = 0; p.l = p.tl = 0; return pinta(p.x, 0, 0) } if (!raf) { antes = performance.now(); raf = requestAnimationFrame(passo) } };
  function alinha() { if (!mede()) return; const x = meio(atual()); if (!p.foi) { p.x = p.tx = x; p.foi = true; pinta(x, 0, p.l) } else if (!p.mao) { p.tx = x; anda() } }
  const perto = x => Math.max(0, Math.min(N - 1, Math.round((x - PAD) / Math.max(1, p.s) - .5)));
  function escolhe(i, voo) {
    p.tx = meio(i); if (voo) { p.tl = 1; clearTimeout(volta); volta = setTimeout(() => { if (!p.mao) { p.tl = 0; anda() } }, 210) } anda();
    const h = L[i].getAttribute('href'); if (location.hash === h || (!location.hash && i === 0)) scrollTo({ top: 0, behavior: calmo() ? 'instant' : 'smooth' }); else { window.daAba = true; location.hash = h; setTimeout(() => window.daAba = false, 80) }
  }
  nav.addEventListener('pointerdown', e => { if (e.button) return; nav.setPointerCapture(e.pointerId); clearTimeout(volta); mede(); const x = meio(perto(e.clientX - nav.getBoundingClientRect().left)); p.mao = true; p.tl = 1; p.tx = x; g = { x: e.clientX, t: performance.now(), arrasta: false, c: x }; anda() });
  nav.addEventListener('pointermove', e => { if (!p.mao) return; const d = e.clientX - g.x; if (!g.arrasta) { if (Math.abs(d) <= 3) return; g.arrasta = true } const a = meio(0), b = meio(N - 1), x = g.c + d; p.tx = x < a ? a - 14 * (1 - Math.exp((x - a) / 42)) : x > b ? b + 14 * (1 - Math.exp((b - x) / 42)) : x; anda() });
  const solta = e => { if (!p.mao) return; p.mao = false; if (e.type === 'pointercancel') { p.tl = 0; p.tx = meio(atual()); return anda() } const rapido = !g.arrasta && performance.now() - g.t < 240, i = perto(g.arrasta ? p.tx + p.vx * .03 : p.tx); if (!rapido) p.tl = 0; escolhe(i, rapido) };
  nav.addEventListener('pointerup', solta); nav.addEventListener('pointercancel', solta);
  nav.addEventListener('click', e => { if (e.detail) e.preventDefault() }); nav.addEventListener('contextmenu', e => e.preventDefault()); nav.addEventListener('dragstart', e => e.preventDefault());
  new MutationObserver(alinha).observe(fundo, { subtree: true, attributes: true, attributeFilter: ['aria-current'] }); new ResizeObserver(alinha).observe(nav); alinha();

  /* Pílula que desliza nas partes da área.
     Original: Segmented Tabs, de @emiralbayrak038, https://21st.dev/@emiralbayrak038/components/segmented-tabs (mola 500/38).
     Mudou: anda também entre duas linhas, para as seis partes ficarem sempre à vista. */
  const liga = S => {
    const i = document.createElement('i'); i.className = 'pilula'; S.prepend(i); const e = { x: 0, y: 0, w: 0, h: 0 }, v = { x: 0, y: 0, w: 0, h: 0 }; let a, r = 0, t0 = 0, foi = false;
    const poe = () => { i.style.transform = `translate3d(${f(e.x)}px,${f(e.y)}px,0)`; i.style.width = f(e.w) + 'px'; i.style.height = f(e.h) + 'px' };
    const vai = t => { const dt = Math.min(.032, Math.max(.001, (t - t0) / 1000)); t0 = t; let q = true; for (const k in e) { v[k] += ((a[k] - e[k]) * 500 - v[k] * 38) * dt; e[k] += v[k] * dt; if (Math.abs(a[k] - e[k]) > .1 || Math.abs(v[k]) > 1) q = false } if (q) Object.assign(e, a); poe(); r = q || !S.isConnected ? 0 : requestAnimationFrame(vai) };
    const alvo = () => { const b = S.querySelector('[aria-selected=true]'); if (!b || !b.offsetWidth) return; a = { x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight }; if (!foi || calmo()) { Object.assign(e, a); foi = true; return poe() } if (!r) { t0 = performance.now(); r = requestAnimationFrame(vai) } };
    new MutationObserver(alvo).observe(S, { subtree: true, attributes: true, attributeFilter: ['aria-selected'] }); new ResizeObserver(alvo).observe(S); alvo();
  };
  const ve = () => document.querySelectorAll('.seletor:not([data-ok])').forEach(S => { S.dataset.ok = 1; liga(S) }); new MutationObserver(ve).observe(document.getElementById('v'), { childList: true }); ve();
})();
