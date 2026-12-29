// A split-flap board drawn on a canvas. Each cell only turns forward through the alphabet, one flap at a time, like the real ones.
export function Board(cv, o) {
  const ctx = cv.getContext('2d'), RING = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ', TALL = 1.42;
  let D = 1, w, h, g, gx, pack, slot, half, faces = [], back, cells = [], raf = 0, last = 0;
  const rnd = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  for (let r = 0; r < o.rows; r++) for (let c = 0; c < o.cols; c++) { const k = r * o.cols + c; cells.push({ r, c, at: 0, to: 0, f: 0, wait: 0, rate: 1 / (50 + rnd(k + 5) * 12), lift: rnd(k + 40) * .05, tip: (rnd(k + 90) - .5) * .9, land: 0 }); }
  const make = (W, H) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(W)); c.height = Math.max(1, Math.round(H)); return c; };
  const box = (x, X, y, W, H, tl, bl) => { x.beginPath(); x.roundRect(X, y, W, H, [tl, tl, bl, bl]); };

  // one full flap face per letter: plastic, letter, wear, and the light falling down it
  const grain = (() => { const c = make(220, 220), x = c.getContext('2d'), d = x.createImageData(220, 220); for (let i = 0; i < d.data.length; i += 4) { const v = rnd(i * .37) > .5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = rnd(i * .11) * 9; } x.putImageData(d, 0, 0); return c; })();
  function face(ch) {
    const c = make(w, h), x = c.getContext('2d'), R = w * .045, y2 = half + slot;
    x.save(); x.beginPath(); x.roundRect(0, 0, w, half, [R, R, R * .25, R * .25]); x.roundRect(0, y2, w, half, [R * .25, R * .25, R, R]); x.clip();
    x.fillStyle = '#2b2d30'; x.fillRect(0, 0, w, h);
    if (ch !== ' ') {
      const size = h * .84; x.font = o.font(size); x.textBaseline = 'alphabetic'; x.fillStyle = '#f2f0ea';
      const m = x.measureText(ch), iw = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, cap = x.measureText('H').actualBoundingBoxAscent, k = Math.min(1, w * .82 / iw);
      x.save(); x.translate(w / 2, h / 2 + cap / 2); x.scale(k, 1); x.fillText(ch, (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, 0); x.restore();
    }
    x.globalAlpha = 1; for (let X = 0; X < w; X += 220) for (let Y = 0; Y < h; Y += 220) x.drawImage(grain, X, Y);
    const s = (y0, y1, list) => { const q = x.createLinearGradient(0, y0, 0, y1); for (const [t, k] of list) q.addColorStop(t, k); x.fillStyle = q; x.fillRect(0, y0, w, y1 - y0); };
    s(0, half, [[0, 'rgba(255,255,255,.075)'], [.1, 'rgba(255,255,255,.03)'], [.7, 'rgba(0,0,0,.02)'], [1, 'rgba(0,0,0,.22)']]);
    s(y2, h, [[0, 'rgba(0,0,0,.30)'], [.16, 'rgba(0,0,0,.13)'], [.6, 'rgba(0,0,0,.05)'], [1, 'rgba(255,255,255,.035)']]);
    x.fillStyle = 'rgba(255,255,255,.17)'; x.fillRect(0, y2, w, Math.max(1, D * .8)); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(0, 0, w, Math.max(1, D * .7));
    x.restore();
    x.globalCompositeOperation = 'destination-out'; const nw = w * .042, nh = h * .062; x.fillRect(0, h / 2 - nh, nw, nh * 2); x.fillRect(w - nw, h / 2 - nh, nw, nh * 2);
    return c;
  }
  // what sits behind the flaps: the slot, the axle ends, and the edges of the flaps waiting their turn
  function behind() {
    const c = make(w, h + pack * 2), x = c.getContext('2d'), R = w * .045; x.fillStyle = '#0a0b0c'; box(x, 0, 0, w, h + pack * 2, R * 1.2, R * 1.2); x.fill();
    for (let i = 3; i >= 1; i--) { const e = pack * i / 3.4, v = 48 - i * 9; x.fillStyle = `rgb(${v},${v + 1},${v + 3})`; box(x, i * D * .5, pack - e, w - i * D, h * .3, R, 0); x.fill(); box(x, i * D * .5, pack + h * .7 + e, w - i * D, h * .3, 0, R); x.fill();
      x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(i * D * .5, pack - e + D * .9, w - i * D, D * .7); x.fillRect(i * D * .5, pack + h + e - D * 1.6, w - i * D, D * .7); }
    x.fillStyle = '#0a0b0c'; x.fillRect(0, pack + h * .3, w, h * .4);
    const nh = h * .034; for (const X of [0, w - w * .036]) { x.fillStyle = '#75787b'; x.fillRect(X, pack + h / 2 - nh, w * .036, nh * 2); x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(X, pack + h / 2 + nh * .1, w * .036, nh * .9); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(X, pack + h / 2 - nh * .62, w * .036, nh * .3); }
    return c;
  }
  function paint(q) {
    if (!faces.length) return;
    const X = Math.round(q.c * (w + gx)), Y = q.r * (h + pack * 2 + g), y0 = Y + pack, mid = y0 + half + slot / 2, a = faces[q.at], b = faces[(q.at + 1) % RING.length];
    let f = q.f; ctx.clearRect(X - w * .07, Y, w * 1.14, h + pack * 2); ctx.drawImage(back, X, Y);
    const flat = (img, top) => top ? ctx.drawImage(img, 0, 0, w, half, X, y0, w, half) : ctx.drawImage(img, 0, half + slot, w, half, X, y0 + half + slot, w, half);
    const dim = (top, k, white) => { if (k <= .003) return; ctx.fillStyle = white ? `rgba(255,255,255,${k})` : `rgba(0,0,0,${k})`; ctx.fillRect(X, top ? y0 : y0 + half + slot, w, half); };
    if (f <= 0) { flat(a, 1); flat(a, 0); dim(1, q.lift, 0); dim(0, q.lift * .8, 0); return; }
    const an = Math.PI * f, cs = Math.cos(an), sn = Math.sin(an);
    flat(b, 1); dim(1, .34 * (1 - f) * (1 - f), 0); flat(a, 0); dim(0, .42 * Math.min(1, f * 1.5), 0);
    const down = cs < 0, img = down ? b : a, len = Math.abs(cs) * half, n = Math.max(2, Math.ceil(len / (2.2 * D))), wide = .115 * sn;
    for (let i = 0; i < n; i++) { // hinge first, free edge last, a touch wider as it comes towards you
      const t0 = i / n, t1 = (i + 1) / n, e = 1 + wide * (t0 + t1) / 2, sy = down ? half + slot + t0 * half : half - t1 * half, dy = down ? mid + slot / 2 + t0 * len : mid - slot / 2 - t1 * len;
      ctx.drawImage(img, 0, sy, w, half / n + .5, X - w * (e - 1) / 2, dy, w * e, len / n + .7);
    }
    const lit = down ? .20 * sn * sn : 0, sh = down ? .10 * (1 - f) : .5 * sn * sn; ctx.fillStyle = lit > sh ? `rgba(255,255,255,${lit - sh})` : `rgba(0,0,0,${sh - lit})`;
    ctx.beginPath(); const y1 = down ? mid + slot / 2 : mid - slot / 2, y2 = down ? y1 + len : y1 - len, k = w * wide / 2; ctx.moveTo(X, y1); ctx.lineTo(X + w, y1); ctx.lineTo(X + w + k, y2); ctx.lineTo(X - k, y2); ctx.fill();
    ctx.fillStyle = `rgba(255,255,255,${.1 + .3 * sn})`; ctx.fillRect(X - k, y2 - (down ? D : 0), w + k * 2, D);
  }
  function step(t) {
    const dt = Math.min(48, t - last); last = t; let busy = false;
    for (const q of cells) {
      if (q.wait > 0) { q.wait -= dt; busy = true; continue; }
      if (q.at === q.to && q.f <= 0) { if (q.land > 0) { q.land = 0; paint(q); } continue; }
      busy = true; q.f += dt * q.rate;
      while (q.f >= 1) { q.at = (q.at + 1) % RING.length; q.f -= 1; if (q.at === q.to) { q.f = 0; q.land = 1; } }
      paint(q);
    }
    raf = busy ? requestAnimationFrame(step) : 0;
  }
  const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  return {
    set(row, text, now) {
      text = text.toUpperCase().padEnd(o.cols, ' ');
      for (const q of cells) if (q.r === row) { const k = Math.max(0, RING.indexOf(text[q.c])); if (k !== q.to && !now && q.at === q.to) q.wait = q.c * 16; q.to = k; if (now) { q.at = k; q.f = 0; q.wait = 0; if (faces.length) paint(q); } }
      if (!now) go();
    },
    fit() {
      if (o.cell() < 4) return; // the box has no width yet, so there is nothing to draw on
      D = Math.min(2, devicePixelRatio || 1); w = Math.floor(o.cell() * D); g = Math.round(o.gap() * D); gx = o.wide ? (Math.floor(o.wide() * D) - o.cols * w) / (o.cols - 1) : g; h = Math.round(w * TALL / 2) * 2; slot = Math.max(2, Math.round(h * .014)); h += slot; half = (h - slot) / 2; pack = Math.round(h * .026);
      cv.width = Math.round(o.cols * w + (o.cols - 1) * gx); cv.height = o.rows * (h + pack * 2) + (o.rows - 1) * g; cv.style.width = cv.width / D + 'px'; cv.style.height = cv.height / D + 'px';
      faces = [...RING].map(face); back = behind(); cells.forEach(paint);
    },
  };
}
