// Motor gráfico determinista: todo es función del tiempo T (segundos). Sin temporizadores reales.
// window.build(timeline) crea el DOM; window.setFrame(i) pinta el fotograma i. window.SFX = eventos de sonido.
(() => {
  const $ = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const EASE = {
    lin: (p) => p,
    out: (p) => 1 - Math.pow(1 - p, 3),
    io: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
    back: (p) => { const c = 1.6; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); },
  };
  const md = (s) => String(s).replace(/'/g, '’').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b class="ac">$1</b>');
  // Textos fijos por idioma (ads/ads-nl.mjs → UI); por defecto, inglés.
  const UI_EN = { locale: 'en-US', sample: 'Illustrative sample data', sampleShort: 'Illustrative data', sampleEst: 'Illustrative sample data · estimates', close: 'You close', strongest: 'Strongest window', story: 'Illustrative story', timer: 'Count everyone who walks past', demoTitle: 'Estimated mix out front · aggregated', women: 'Women', men: 'Men', agg: 'passers-by today · one number, not people', chips: ['Counts', 'Rates', 'Trends'], fine: 'Figures shown are illustrative samples, not customer results.', fineStory: 'Illustrative story and figures — not customer results.', device: 'Sample data',
    report: { hd: 'Quarterly summary', q: 'Q3', h: 'What happened in front of your storefront', kp: [['Passers-by', '198,744'], ['Look rate', '31.8%'], ['Est. look time', '3.4 s']], ln: ['Weekday evenings were your strongest window.', 'Look rate was higher in weeks 7–13 than in weeks 1–6.', 'Saturday traffic was up on last quarter.'], ft: 'Illustrative sample · estimates, not guarantees' } };
  let UI = UI_EN;
  const fmtInt = (n) => Math.round(n).toLocaleString(UI.locale);
  const dec1 = (v, d) => v.toLocaleString(UI.locale, { minimumFractionDigits: d, maximumFractionDigits: d });

  let TL = null; const tracks = new Map(); const SFX = []; const scenes = []; const steppers = [];
  // tween: props = { opacity:[a,b], x:[a,b], y:[a,b], scale:[a,b], sx:[a,b], sy:[a,b], num:[a,b,fmt] }
  function tw(el, t0, d, props, ease = 'out') {
    if (!tracks.has(el)) tracks.set(el, {});
    const tr = tracks.get(el);
    for (const k in props) (tr[k] = tr[k] || []).push({ t0, d, a: props[k][0], b: props[k][1], f: props[k][2], ease });
  }
  const pop = (el, t, d = 0.34) => tw(el, t, d, { opacity: [0, 1], y: [34, 0], scale: [0.94, 1] }, 'back');
  const fade = (el, t, d = 0.3) => tw(el, t, d, { opacity: [0, 1] });
  const sfx = (t, type) => SFX.push({ t: +t.toFixed(3), type });

  function words(el, text, t0, step = 0.055) {
    // Revela palabra a palabra conservando el marcado **acento**.
    const parts = String(text).split(/(\*\*.+?\*\*)/).filter(Boolean); let i = 0;
    for (const part of parts) {
      const ac = /^\*\*/.test(part); const txt = part.replace(/\*\*/g, '');
      for (const w of txt.split(/(\s+)/).filter((x) => x.length)) {
        if (/^\s+$/.test(w)) { el.appendChild(document.createTextNode(' ')); continue; }
        const s = $('span', 'w'); s.innerHTML = ac ? `<b class="ac">${md(w)}</b>` : md(w); el.appendChild(s);
        tw(s, t0 + i * step, 0.3, { opacity: [0, 1], y: [38, 0] }, 'out'); i++;
      }
    }
    return t0 + i * step;
  }
  function numTween(el, value, t0, d = 0.9) {
    const m = typeof value === 'number' ? [null, String(value), ''] : String(value).match(/^(\d+(?:\.\d+)?)(%| s)?$/);
    if (!m) { el.textContent = value; return; }
    const target = parseFloat(m[1]); const dec = (m[1].split('.')[1] || '').length; const suf = m[2] || '';
    const f = (v) => (dec ? dec1(v, dec) : fmtInt(v)) + suf;
    el.textContent = f(target); tw(el, t0, d, { num: [0, target, f] }, 'out');
  }
  const illus = (parent, top, t, text = UI.sample) => { const b = $('div', 'illusbar', `<span class="illus">${text}</span>`); b.style.top = top + 'px'; parent.appendChild(b); fade(b, t, 0.4); return b; };
  const below = (el) => Math.round(el.offsetTop + el.offsetHeight) + 22; // coordenadas propias: vale también dentro de la tablet

  const G = {
    hook(sc, S, g, t) { const h = $('div', 'hook' + (g.pos === 'center' ? ' center' : '')); S.appendChild(h); const end = words(h, g.text, t + 0.05); if (g.sub) { const s = $('span', 'sub', md(g.sub)); h.appendChild(s); fade(s, end + 0.15); } sfx(t + 0.05, 'whoosh'); },
    bigtext(sc, S, g, t) { const h = $('div', 'bigtext'); S.appendChild(h); const end = words(h, g.text, t + 0.1, 0.07); if (g.sub) { const s = $('span', 'sub', md(g.sub)); h.appendChild(s); fade(s, end + 0.25, 0.5); } sfx(t + 0.1, 'whoosh'); },
    quote(sc, S, g, t) { const q = $('div', 'quote', md(g.text)); S.appendChild(q); tw(q, t + 0.05, 0.4, { opacity: [0, 1], scale: [0.7, 1] }, 'back'); sfx(t + 0.05, 'pop'); },
    meme(sc, S, g, t) { const m = $('div', 'meme', `<span>${md(g.text)}</span>`); S.appendChild(m); tw(m, t, 0.25, { opacity: [0, 1], scale: [0.9, 1] }, 'back'); },
    tag(sc, S, g, t) { const e = $('div', 'tag' + (g.big ? ' big' : ''), md(g.text)); S.appendChild(e); tw(e, t + 0.05, 0.35, { opacity: [0, 1], x: [-40, 0] }, 'out'); },
    tiles(sc, S, g, t, L) {
      const n = g.items.length; const stack = g.layout === 'stack';
      const box = $('div', stack ? `stack n${n}` : `tiles n${n}` + (g.items.some((i) => String(i.value).length > 7) ? ' long' : '')); if (!stack) box.style.top = L.dataTop + 'px'; S.appendChild(box);
      g.items.forEach((it, i) => { const c = $('div', 'tile card', `<div class="lbl">${md(it.label)}</div><div class="val${i === n - 1 && n > 1 ? ' ac' : ''}"></div>`); box.appendChild(c); const at = t + (it.at ?? 0.3 + i * 0.9); pop(c, at); numTween(c.querySelector('.val'), it.value, at + 0.05, 0.8); sfx(at, 'tick'); });
      illus(S, below(box), t + (g.items[0].at ?? 0.3) + 0.2);
    },
    counter(sc, S, g, t) {
      const top = { top: 300, top2: 490, mid: 880 }[g.pos || 'top'];
      const c = $('div', 'counter card', `<div class="lbl">${md(g.label)}</div><div class="val"></div>`); c.style.top = top + 'px'; S.appendChild(c);
      const at = t + (g.at ?? 0.2); pop(c, at); const v = c.querySelector('.val'); const steps = g.to - g.from; const span = Math.max(0.6, sc.dur - (g.at ?? 0.2) - 0.5);
      v.textContent = g.to; tw(v, at, span, { num: [g.from, g.to, (x) => String(Math.floor(x + 0.001))] }, 'lin');
      for (let i = 1; i <= steps; i++) sfx(at + (span * i) / steps, 'tick');
      if (g.pos !== 'top2') illus(S, top + (g.pos === 'top' && sc.gfx.some((x) => x.pos === 'top2') ? 380 : 190), at + 0.2);
    },
    hours(sc, S, g, t) {
      const c = $('div', 'chart card', `<h3>${md(g.title)}</h3><div class="bars"></div><div class="axis"></div><div class="foot"><div class="peak"></div><span class="illus">${UI.sample}</span></div>`); S.appendChild(c);
      const bars = c.querySelector('.bars'), axis = c.querySelector('.axis'); const [h0, h1] = g.highlight; const ctr = (h0 + h1) / 2 - 0.5; const gs = (h, m, s) => Math.exp(-((h - m) ** 2) / (2 * s * s));
      if (sc.gfx.some((x) => x.t === 'tag')) { c.style.zoom = 0.86; c.style.top = Math.round(440 / 0.86) + 'px'; }
      pop(c, t + 0.1, 0.4);
      for (let h = 8; h <= 21; h++) {
        const v = 0.2 + 0.22 * gs(h, 12.5, 1.4) + 0.74 * gs(h, ctr, 1.3) + 0.03 * ((h * 7) % 3);
        const b = $('div', 'bar' + (h >= h0 && h < h1 ? ' hi' : '') + (g.closedAt && h >= g.closedAt ? ' off' : '')); b.style.height = Math.round(clamp(v, 0.08, 1) * 100) + '%'; bars.appendChild(b);
        tw(b, t + 0.35 + (h - 8) * 0.05, 0.5, { sy: [0, 1] }, 'out');
        axis.appendChild($('span', '', h % 2 === 0 ? String(h).padStart(2, '0') : ''));
      }
      sfx(t + 0.4, 'rise');
      if (g.closedAt) { const line = $('div', 'closed', `<i>${UI.close}</i>`); bars.appendChild(line); const idx = g.closedAt - 8; line.style.left = `calc(${(idx / 14) * 100}% - 5px)`; fade(line, t + 1.3, 0.3); sfx(t + 1.3, 'pop'); }
      const pk = c.querySelector('.peak'); pk.innerHTML = `${UI.strongest} <b>${String(h0).padStart(2, '0')}:00–${String(h1).padStart(2, '0')}:00</b>`; fade(pk, t + 1.5, 0.4); sfx(t + 1.5, 'tick');
    },
    compare(sc, S, g, t) {
      const num = (v) => parseFloat(String(v).replace(/[^\d.]/g, '')); const mx = Math.max(num(g.a.value), num(g.b.value));
      const c = $('div', 'compare card', `<h3>${md(g.title)}</h3><div class="cols"><div class="col"><div class="v"></div><div class="b"></div></div><div class="col hi"><div class="v"></div><div class="b"></div></div></div><div class="names"><span>${md(g.a.label)}</span><span>${md(g.b.label)}</span></div>${g.sub ? `<div class="sub">${md(g.sub)}</div>` : ''}<div class="foot"><span class="illus">${UI.sample}</span></div>`); S.appendChild(c);
      if (sc.gfx.some((x) => x.t === 'tag')) { c.style.zoom = 0.9; c.style.top = Math.round(440 / 0.9) + 'px'; }
      pop(c, t + 0.1, 0.4);
      [g.a, g.b].forEach((x, i) => { const col = c.querySelectorAll('.col')[i]; const b = col.querySelector('.b'), v = col.querySelector('.v'); b.style.height = Math.round((num(x.value) / mx) * 225) + 'px'; const at = t + 0.5 + i * 0.9; tw(b, at, 0.6, { sy: [0, 1] }, 'out'); fade(v, at, 0.3); numTween(v, x.value, at, 0.6); sfx(at, 'tick'); });
      if (g.sub) { fade(c.querySelector('.sub'), t + 2.4, 0.4); sfx(t + 2.4, 'tick'); }
    },
    funnel(sc, S, g, t) {
      const rows = [['Walked past', 100], ['Looked', 32], ['Stopped', 9]];
      const c = $('div', 'funnel card'); S.appendChild(c); fade(c, g.show === 2 && !g.settled ? t : -1, 0.3);
      rows.forEach(([l, n], i) => {
        const r = $('div', `row r${i + 1}`, `<div class="top"><div class="lbl">${l}</div><div class="n"></div></div><div class="track"><div class="fill" style="width:${n}%"></div></div>`); c.appendChild(r);
        const isNew = !g.settled && i === g.show - 1; const shown = i < g.show;
        const ne = r.querySelector('.n'); ne.textContent = n;
        if (!shown) r.style.visibility = 'hidden';
        else if (isNew || (g.show === 2 && !g.settled && i === 0)) { const at = t + (i === 0 ? 0.15 : 0.55); fade(r, at, 0.25); tw(r.querySelector('.fill'), at, 0.7, { sx: [0, 1] }, 'out'); tw(ne, at, 0.7, { num: [0, n, fmtInt] }, 'out'); sfx(at, 'tick'); }
      });
      const f = $('div', '', `<span class="illus">${UI.sample}</span>`); c.appendChild(f);
    },
    checklist(sc, S, g, t) {
      const c = $('div', 'checklist' + (g.compact ? ' compact' : '')); S.appendChild(c); const sym = { check: '✓', cross: '✕', q: '?' }[g.style];
      if (sc.gfx.some((x) => x.t === 'quote' || x.t === 'hook')) c.style.top = '720px';
      if (g.top) c.style.top = g.top + 'px';
      g.items.forEach((it, i) => { const e = $('div', 'it card', `<div class="ic ${g.style}">${sym}</div><div>${md(it)}</div>`); c.appendChild(e); const at = t + (g.at ?? 0.35) + i * (g.step ?? 1); tw(e, at, 0.35, { opacity: [0, 1], x: [-50, 0] }, 'out'); tw(e.querySelector('.ic'), at + 0.1, 0.3, { scale: [0, 1] }, 'back'); sfx(at, g.style === 'cross' ? 'thud' : 'tick'); });
    },
    price(sc, S, g, t) {
      const c = $('div', 'price card', `<div class="plan">MONITOR</div><div class="amt"><sup>€</sup>299</div><div class="per">per quarter · per location</div><hr><div class="inc"><b>✓</b> Installation &amp; initial configuration included</div>`); S.appendChild(c);
      if (g.compact) c.style.top = '300px';
      tw(c, t + 0.05, 0.45, { opacity: [0, 1], scale: [0.86, 1] }, 'back'); fade(c.querySelector('.inc'), t + 1.1, 0.4); fade(c.querySelector('hr'), t + 1.0, 0.3); sfx(t + 0.05, 'pop'); sfx(t + 1.1, 'tick');
    },
    report(sc, S, g, t) {
      const R = UI.report; const c = $('div', 'report', `<div class="hd"><span>${R.hd}</span><span>${R.q}</span></div><h3>${R.h}</h3><div class="kp">${R.kp.map(([a, b]) => `<div><small>${a}</small><strong>${b}</strong></div>`).join('')}</div>${R.ln.map((x) => `<div class="ln"><i></i><span>${x}</span></div>`).join('')}<div class="ft">${R.ft}</div>`); S.appendChild(c);
      c.style.zoom = 0.92; if (sc.gfx.some((x) => x.t === 'tag')) { c.style.zoom = 0.8; c.style.top = Math.round(440 / 0.8) + 'px'; }
      tw(c, t + 0.1, 0.55, { opacity: [0, 1], y: [120, 0], scale: [0.94, 1] }, 'out'); sfx(t + 0.1, 'whoosh');
      c.querySelectorAll('.ln').forEach((l, i) => { const at = t + 1.0 + i * 0.75; tw(l, at, 0.35, { opacity: [0, 1], x: [-24, 0] }, 'out'); sfx(at, 'tick'); });
    },
    steps(sc, S, g, t) {
      const c = $('div', 'steps'); S.appendChild(c);
      g.items.forEach((it, i) => { const e = $('div', 'st card', `<div class="no">${i + 1}</div><div class="tx">${md(it)}</div>`); c.appendChild(e); const at = t + 0.3 + i * Math.min(0.8, (sc.dur - 1.2) / g.items.length); tw(e, at, 0.35, { opacity: [0, 1], x: [-50, 0] }, 'out'); sfx(at, 'tick'); });
    },
    split(sc, S, g, t) {
      const c = $('div', 'split'); S.appendChild(c);
      [['a', g.a], ['b2', g.b]].forEach(([k, x]) => { const e = $('div', `sp card ${k}`, `<div class="h">${md(x.head)}</div><div class="b">→ ${md(x.body)}</div>`); c.appendChild(e); const at = t + (x.at ?? 0.3); pop(e, at, 0.4); tw(e.querySelector('.b'), at + 0.9, 0.35, { opacity: [0, 1], x: [-20, 0] }); sfx(at, 'pop'); sfx(at + 0.9, 'tick'); });
    },
    demo(sc, S, g, t) {
      const ages = [['18–24', 18], ['25–34', 27], ['35–44', 21], ['45–54', 16], ['55+', 18]];
      const c = $('div', 'demo card', `<h3>${UI.demoTitle}</h3>${ages.map(([a, p]) => `<div class="r"><span>${a}</span><div class="t"><div class="f" style="width:${p * 3}%"></div></div><em>${p}%</em></div>`).join('')}<div class="sx"><div class="w">${UI.women} 54%</div><div class="m">${UI.men} 46%</div></div><div class="foot"><span class="illus">${UI.sampleEst}</span></div>`); S.appendChild(c);
      pop(c, t + 0.1, 0.4); c.querySelectorAll('.r').forEach((r, i) => { const at = t + 0.5 + i * 0.28; tw(r.querySelector('.f'), at, 0.6, { sx: [0, 1] }, 'out'); fade(r.querySelector('em'), at + 0.2, 0.3); sfx(at, 'tick'); });
      const sx = c.querySelector('.sx'); tw(sx, t + 2.6, 0.5, { opacity: [0, 1], sx: [0.2, 1] }, 'out'); sfx(t + 2.6, 'pop');
    },
    dots(sc, S, g, t) {
      const box = $('div', 'dotsbox'); S.appendChild(box); const conv = t + Math.min(2.2, sc.dur * 0.45);
      for (let i = 0; i < 56; i++) { const d = $('div', 'dot'); const r1 = ((i * 9301 + 49297) % 233280) / 233280, r2 = ((i * 7919 + 1234) % 10007) / 10007; const y0 = 40 + r1 * 440, x0 = -60 - r2 * 700, x1 = x0 + 520 + r1 * 380; d.style.left = '0px'; d.style.top = '0px'; box.appendChild(d);
        tw(d, t, conv - t, { x: [x0, x1], y: [y0, y0 + (r2 - 0.5) * 60] }, 'lin'); tw(d, conv, 0.55, { x: [x1, 529], y: [y0 + (r2 - 0.5) * 60, 240], opacity: [1, 0], scale: [1, 0.3] }, 'io'); }
      const a = $('div', 'agg', `<div class="n"></div><div class="l">${UI.agg}</div>`); S.appendChild(a); tw(a, conv + 0.35, 0.4, { opacity: [0, 1], scale: [0.8, 1] }, 'back'); numTween(a.querySelector('.n'), 2184, conv + 0.35, 0.7); sfx(conv, 'whoosh'); sfx(conv + 0.4, 'pop');
      const ch = $('div', 'chips', UI.chips.map((x) => `<div>${x}</div>`).join('')); S.appendChild(ch); [...ch.children].forEach((c, i) => { pop(c, conv + 1.0 + i * 0.3); sfx(conv + 1.0 + i * 0.3, 'tick'); });
      illus(S, 930, conv + 1.2);
    },
    timer(sc, S, g, t) {
      const c = $('div', 'timer card', `<div class="n"></div><div class="tr"><div class="lbl">${md(g.label || UI.timer)}</div><div class="tk"><div class="fl"></div></div></div>`); S.appendChild(c); pop(c, t, 0.25);
      const d = Math.min(g.seconds, sc.dur - 0.1); tw(c.querySelector('.n'), t, d, { num: [g.seconds, 0, (x) => String(Math.ceil(x - 0.001))] }, 'lin'); tw(c.querySelector('.fl'), t, d, { sx: [1, 0] }, 'lin');
      for (let i = 0; i < g.seconds; i++) sfx(t + (i * d) / g.seconds, 'beep');
    },
    end(sc, S, g, t) {
      const e = $('div', 'end', `<div class="tile">${TL.brand.logoSvg}</div><div class="name">${TL.brand.name}</div><div class="line"><span>${md(g.line)}</span></div><div class="btn">${TL.brand.cta}</div><div class="offer">${TL.brand.offer}</div><div class="fine">${TL.story ? UI.fineStory : UI.fine}</div>`); S.appendChild(e);
      const q = (s) => e.querySelector(s);
      tw(q('.tile'), t + 0.05, 0.4, { opacity: [0, 1], scale: [0.6, 1] }, 'back'); fade(q('.name'), t + 0.2, 0.3); tw(q('.line'), t + 0.4, 0.4, { opacity: [0, 1], y: [30, 0] }); tw(q('.btn'), t + 0.8, 0.4, { opacity: [0, 1], scale: [0.8, 1] }, 'back'); fade(q('.offer'), t + 1.1, 0.3); fade(q('.fine'), t + 1.2, 0.3);
      tw(q('.btn'), t + 1.6, 0.4, { scale: [1, 1.06] }, 'io'); tw(q('.btn'), t + 2.0, 0.4, { scale: [1.06, 1] }, 'io');
      sfx(t + 0.05, 'whoosh'); sfx(t + 0.8, 'pop');
    },
    // Zona de medición sobre el suelo. La línea de conteo cruza el recorrido de la gente (de un borde
    // de la acera al otro) y el contador sube en el instante en que alguien la pisa, con un anillo
    // donde pisa. Los cruces se detectan en el propio plano (pipeline/crossings.py).
    zone(sc, S, g, t) {
      const z = sc.zone; if (!z) return; const W = sc.wrapEl; const q = z.quad, [p1, p2] = z.line;
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '0 0 1080 1920'); svg.setAttribute('class', 'zone');
      svg.innerHTML = `<polygon points="${q.map((p) => p.join(',')).join(' ')}" fill="rgba(124,108,240,.20)" stroke="#b9afff" stroke-width="4" stroke-linejoin="round"/><line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="#ffffff" stroke-width="7" stroke-dasharray="26 14" stroke-linecap="round"/><circle cx="${p1[0]}" cy="${p1[1]}" r="10" fill="#fff"/><circle cx="${p2[0]}" cy="${p2[1]}" r="13" fill="#fff"/>`;
      W.appendChild(svg); tw(svg, t + 0.1, 0.35, { opacity: [0, 1] });
      const ty = Math.min(p1[1], q[0][1], q[1][1]) - 215; const high = ty > 820 && ty < 1270;
      const tag = $('div', 'ztag', `<b></b><span>${md(g.label)}</span><i>${UI.sampleShort}</i>`); tag.style.left = (high ? 56 : Math.max(40, Math.min(p1[0] + 26, 600))) + 'px'; tag.style.top = (high ? (sc.gfx.some((x) => x.t === 'tag') ? 400 : sc.gfx.some((x) => x.t === 'hook') ? 720 : 300) : ty) + 'px'; W.appendChild(tag);
      tw(tag, t + 0.2, 0.3, { opacity: [0, 1], y: [24, 0] }, 'back');
      const n = tag.querySelector('b'); const base = g.to - z.events.length; steppers.push({ el: n, base, times: z.events.map((e) => t + e.t) });
      z.events.forEach((e) => { const r = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse'); r.setAttribute('cx', e.x); r.setAttribute('cy', e.y); r.setAttribute('rx', 64); r.setAttribute('ry', 24); r.setAttribute('fill', 'none'); r.setAttribute('stroke', '#ffffff'); r.setAttribute('stroke-width', 7); r.style.transformOrigin = `${e.x}px ${e.y}px`; r.style.opacity = 0; svg.appendChild(r);
        tw(r, t + e.t - 0.002, 0.002, { opacity: [0, 1] }, 'lin'); tw(r, t + e.t, 0.55, { opacity: [1, 0], scale: [0.35, 1.35] }, 'out'); sfx(t + e.t, 'tick'); });
    },
    // Panel pequeño y translúcido dentro de la escena (no tapa el plano).
    hud(sc, S, g, t) {
      const h = $('div', 'hud', (g.title ? `<div class="ht">${md(g.title)}</div>` : '') + g.rows.map((r) => `<div class="hr"><span>${md(r.label)}</span><b></b></div>`).join('') + `<i>${UI.sampleShort}</i>`); h.style.left = g.pos[0] + 'px'; h.style.top = g.pos[1] + 'px'; S.appendChild(h);
      tw(h, t + 0.1, 0.3, { opacity: [0, 1], x: [-30, 0] });
      g.rows.forEach((r, i) => { const row = h.querySelectorAll('.hr')[i]; const at = t + (r.at ?? 0.25 + i * 0.7); if (i > 0 || r.at) tw(row, at, 0.3, { opacity: [0, 1], y: [14, 0] }); numTween(row.querySelector('b'), r.value, at, 0.7); sfx(at, 'tick'); });
    },
  };

  // Homografía rectángulo → cuadrilátero (para "pintar" gráficos sobre una pantalla dentro del plano).
  function m3d(w, h, q) {
    const s = [[0, 0], [w, 0], [w, h], [0, h]]; const A = [], B = [];
    for (let i = 0; i < 4; i++) { const [x, y] = s[i], [u, v] = q[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); B.push(v); }
    for (let c = 0; c < 8; c++) { let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]]; [B[c], B[p]] = [B[p], B[c]];
      for (let r = 0; r < 8; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; B[r] -= f * B[c]; } }
    const H = B.map((b, i) => b / A[i][i]); return `matrix3d(${H[0]},${H[3]},0,${H[6]},${H[1]},${H[4]},0,${H[7]},0,0,1,0,${H[2]},${H[5]},0,1)`;
  }

  window.build = (timeline) => {
    TL = timeline; UI = { ...UI_EN, ...(TL.ui || {}) }; const stage = document.getElementById('stage');
    TL.scenes.forEach((sc, si) => {
      const has = (k) => (sc.gfx || []).some((x) => x.t === k); const isEnd = has('end');
      const S = $('div', 'scene' + (isEnd ? ' endv' : '')); stage.appendChild(S); const t = sc.start; const o = { sc, S, img: null };
      let C = S;
      if (sc.shots) {
        const W = $('div', 'vwrap'); S.appendChild(W); sc.wrapEl = W; o.wrap = W; const img = $('img', 'vid' + (sc.dim || isEnd ? ' blur' : '')); W.appendChild(img); o.img = img;
        if (sc.screenQuad) { const E = 8, q = sc.screenQuad.map(([x, y], i) => [x + (i === 0 || i === 3 ? -E : E), y + (i < 2 ? -E : E)]); const w = 860; const wd = (Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) + Math.hypot(q[2][0] - q[3][0], q[2][1] - q[3][1])) / 2, hd = (Math.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1]) + Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1])) / 2; const h = Math.round((w * hd) / wd);
          const scr = $('div', 'scr', `<div class="sh"><span>${TL.brand.name}</span><em>${UI.device}</em></div>`); scr.style.height = h + 'px'; scr.style.width = w + 'px'; scr.style.transform = m3d(w, h, q); W.appendChild(scr); C = $('div', 'scrin'); C.style.top = '-175px'; scr.appendChild(C); }
        S.appendChild($('div', isEnd ? 'endtint' : sc.dim ? 'dim' : 'shade'));
      } else { S.appendChild($('div', 'darkbg')); S.appendChild($('div', 'grid')); if (si > 0) sfx(t, 'whoosh'); if (!isEnd) S.appendChild($('div', 'wm', `${TL.brand.logoSvg}<span>${TL.brand.name}</span>`)); if (!isEnd) { C = $('div', 'dkwrap'); S.appendChild(C); } }
      const L = { dataTop: has('hook') || has('quote') || has('meme') ? 720 : has('tag') ? 400 : 300 };
      for (const g of sc.gfx || []) { const inScr = sc.screenQuad && !['tag', 'hook'].includes(g.t); G[g.t](sc, inScr ? C : (C.className === 'scrin' ? S : C), g, t + (['counter', 'checklist', 'tiles', 'hud', 'zone'].includes(g.t) ? 0 : g.at || 0), L); }
      if (TL.story && !isEnd) S.appendChild($('div', 'storytag' + (sc.screenQuad ? ' low' : ''), UI.story));
      if (sc.caps && sc.caps.length) { const c = $('div', 'cap' + (isEnd ? ' endcap' : sc.screenQuad ? ' low' : ''), '<span></span>'); S.appendChild(c); o.cap = c.firstChild; }
      scenes.push(o);
    });
    window.SFX = SFX; return SFX;
  };

  const pad = (n) => String(n).padStart(5, '0');
  window.setFrame = async (i) => {
    const T = i / TL.fps; const jobs = [];
    for (const o of scenes) {
      const { sc, S } = o; const on = T >= sc.start - 1e-6 && T < sc.start + sc.dur - 1e-6; S.style.display = on ? 'block' : 'none'; if (!on) continue;
      if (o.img) { const lt = T - sc.start; let sh = sc.shots[0]; for (const x of sc.shots) if (lt >= x.t0 - 1e-6) sh = x; const p = lt / sc.dur;
        const idx = (Math.round((sh.from + (lt - sh.t0) * sh.speed) * TL.fps) % sh.n) + 1; const src = `${sh.dir}/${pad(idx)}.jpg`;
        if (o.img.dataset.s !== src) { o.img.dataset.s = src; o.img.src = src; jobs.push(o.img.decode().catch(() => {})); }
        const kb = sc.screenQuad ? 1.0 + 0.04 * p : sc.zoomIn ? 1.02 + 0.05 * p : 1.07 - 0.05 * p; o.wrap.style.transformOrigin = `${sh.ox}% ${sh.oy}%`; o.wrap.style.transform = `scale(${(kb * sh.z).toFixed(4)})`; }
      if (o.cap) { const ch = sc.caps.find((c) => T >= c.t0 && T < c.t1); if (ch) { o.cap.textContent = ch.text; const q = clamp((T - ch.t0) / 0.1); o.cap.style.opacity = 1; o.cap.style.transform = `scale(${(0.9 + 0.1 * EASE.out(q)).toFixed(3)})`; o.cap.style.display = 'inline-block'; } else o.cap.style.opacity = 0; }
    }
    for (const st of steppers) st.el.textContent = fmtInt(st.base + st.times.filter((x) => T >= x).length);
    for (const [el, tr] of tracks) {
      const v = {};
      for (const k in tr) { const list = tr[k]; let cur = null; for (const x of list) if (T >= x.t0) cur = x; if (!cur) { v[k] = list[0].a; if (k === 'num') v.f = list[0].f; continue; } const p = EASE[cur.ease](clamp((T - cur.t0) / cur.d)); v[k] = cur.a + (cur.b - cur.a) * p; if (k === 'num') v.f = cur.f; }
      if ('opacity' in v) el.style.opacity = clamp(v.opacity).toFixed(3);
      if ('num' in v) el.textContent = v.f(v.num);
      if ('x' in v || 'y' in v || 'scale' in v || 'sx' in v || 'sy' in v) el.style.transform = `translate(${(v.x || 0).toFixed(1)}px,${(v.y || 0).toFixed(1)}px) scale(${(v.scale ?? 1).toFixed(4)}) scaleX(${(v.sx ?? 1).toFixed(4)}) scaleY(${(v.sy ?? 1).toFixed(4)})`;
    }
    if (jobs.length) await Promise.all(jobs);
  };
})();
