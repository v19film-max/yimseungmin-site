/* 직접 그리는 유리. 뒤 화면을 굴절시키는 기능이 없는 브라우저(아이폰, 사파리, 파이어폭스)에서만 쓴다.
   유리 뒤에 있는 것(이름, 쇼릴, 썸네일, 글자)을 그림판에 옮겨 그린 뒤, 크롬용 필터와 같은 식으로 휘게 한다.
   글자 윤곽: Anybody (SIL Open Font License), 폭 50/100/150 */
window.drawnGlass = ({ veil, track, reel, viewer, letters }) => {
  const GLYPH = {"Y":{"o":"MLLLLLLLLLZ","n":[[92,0,222,0,222,219,310,675,179,675,158,368,157,368,135,675,3,675,92,220],[267,0,437,0,437,251,693,675,509,675,353,385,352,385,194,675,10,675,267,251],[442,0,651,0,651,282,1077,675,840,675,548,402,548,402,254,675,17,675,442,283]]},"I":{"o":"MLLLZ","n":[[9,0,140,0,140,675,9,675],[64,0,234,0,234,675,64,675],[120,0,328,0,328,675,120,675]]},"M":{"o":"MLLLLLLLLLLLLLLLZ","n":[[8,0,136,0,136,581,140,581,168,17,311,17,339,581,343,581,343,0,471,0,471,675,262,675,241,117,238,117,217,675,8,675],[40,0,208,0,208,558,210,558,346,18,545,18,681,558,683,558,683,0,851,0,851,675,577,675,446,140,445,140,314,675,40,675],[71,0,279,0,279,536,281,536,525,20,779,20,1023,536,1025,536,1025,0,1233,0,1233,675,891,675,653,162,651,162,413,675,71,675]]},"S":{"o":"MQQQQQQQQQQLQQQQQQQQQQQQLQQZ","n":[[148,-4,289,-4,289,70,288,144,288,202,288,286,273,318,258,350,184,390,147,410,143,429,139,448,139,508,139,546,139,566,138,586,148,586,157,586,157,566,157,546,157,433,287,433,287,529,287,605,288,681,149,681,8,681,8,609,9,536,9,478,9,397,24,361,39,325,117,285,150,267,153,246,157,225,157,170,157,128,157,110,157,91,148,91,139,91,138,110,138,129,138,246,8,246,8,140,8,68,8,-4,148,-4],[334,-4,509,-4,571,58,633,121,633,209,633,296,580,330,527,365,383,395,296,413,245,430,194,446,194,493,194,528,231,547,267,566,329,566,387,566,425,543,462,521,462,436,633,436,633,548,569,614,505,681,331,681,157,681,94,620,30,559,30,473,30,387,84,349,138,310,278,281,366,264,416,247,466,231,466,185,466,147,429,129,393,111,333,111,272,111,236,134,199,157,199,244,29,244,29,126,92,61,154,-4,334,-4],[521,-3,729,-3,854,48,978,98,978,216,978,306,888,343,797,380,581,401,445,416,348,431,250,445,250,478,250,510,323,529,397,547,511,547,617,547,693,522,768,496,768,440,978,440,978,566,851,624,724,682,514,682,307,682,179,632,51,582,51,469,51,376,145,336,239,296,440,277,583,261,679,249,776,237,776,200,776,166,702,149,629,132,518,132,407,132,334,159,260,186,260,242,51,242,51,112,176,55,301,-3,521,-3]]},"E":{"o":"MLLLLLLLLLLLZ","n":[[9,0,195,0,195,96,139,96,139,296,194,296,194,390,139,390,139,579,195,579,195,675,9,675],[37,0,531,0,531,116,207,116,207,287,507,287,507,397,207,397,207,559,531,559,531,675,37,675],[65,0,868,0,868,135,275,135,275,279,821,279,821,404,275,404,275,540,868,540,868,675,65,675]]},"U":{"o":"MQQLLLQQQQLLLQQZ","n":[[149,-4,225,-4,257,24,289,52,289,118,289,675,158,675,158,136,158,111,157,102,155,92,149,92,143,92,141,102,140,111,140,136,140,675,10,675,10,118,10,52,41,24,73,-4,149,-4],[347,-4,500,-4,575,49,651,101,651,225,651,675,481,675,481,243,481,173,449,142,417,112,347,112,276,112,244,142,212,173,212,243,212,675,42,675,42,225,42,101,118,49,194,-4,347,-4],[545,-3,775,-3,894,74,1014,152,1014,332,1014,675,804,675,804,351,804,235,742,184,680,132,545,132,411,132,348,184,286,235,286,351,286,675,76,675,76,332,76,152,196,74,315,-3,545,-3]]},"N":{"o":"MLLLLLLLLLLLZ","n":[[8,0,136,0,136,579,140,579,164,0,370,0,370,675,241,675,238,100,236,100,210,675,8,675],[40,0,209,0,209,554,211,554,459,0,726,0,726,675,557,675,556,129,554,129,310,675,40,675],[71,0,281,0,281,530,283,530,753,0,1083,0,1083,675,873,675,873,159,873,159,410,675,71,675]]},"G":{"o":"MQLLLLLLLQQQQQQQQLQQQQQQZ","n":[[126,-4,187,-3,207,39,226,0,287,0,287,336,150,336,150,247,162,247,162,201,163,125,160,108,156,92,150,92,139,92,139,124,138,157,138,330,138,543,139,564,139,585,148,585,157,585,157,562,157,539,157,422,287,422,287,514,287,598,287,681,148,681,9,681,8,599,8,518,8,341,8,168,9,82,9,-4,126,-4],[326,-4,482,-3,527,84,546,0,641,0,641,350,352,350,352,250,468,250,467,226,463,162,434,136,406,111,342,111,273,111,236,156,200,200,200,334,200,489,236,527,273,566,341,566,406,566,436,537,467,507,471,427,641,427,638,527,573,604,509,681,340,681,160,681,94,595,28,510,28,340,28,172,92,84,157,-4,326,-4],[526,-4,778,-2,847,130,866,0,995,0,995,365,555,365,555,253,773,253,772,251,764,199,709,165,655,131,535,131,408,131,334,187,261,243,261,339,261,435,334,491,408,547,534,547,655,547,716,512,776,476,785,431,995,431,988,540,859,611,731,682,533,682,313,682,180,592,48,502,48,339,48,177,177,86,305,-4,526,-4]]}};
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const board = () => { const c = document.createElement('canvas'); return [c, c.getContext('2d', { willReadFrequently: false })]; };
  const fit = (c, w, h) => { if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } };
  const [top, topG] = board(), [back, backG] = board(), [drop, dropG] = board();
  const src = document.createElement('canvas'), srcG = src.getContext('2d', { willReadFrequently: true });
  veil.children[0].append(top);

  function letter(g, l, size) {
    const r = l.el.getBoundingClientRect(), s = GLYPH[l.el.textContent];
    if (!s || r.bottom < 0) return;
    const hi = l.w > 100 ? 1 : 0, k = (l.w - 50 - hi * 50) / 50, a = s.n[hi], b = s.n[hi + 1];
    const e = size / 1000, y0 = r.top + size * .6375;
    let i = 0;
    const p = () => { const x = r.left + (a[i] + (b[i] - a[i]) * k) * e, y = y0 - (a[i + 1] + (b[i + 1] - a[i + 1]) * k) * e; i += 2; return [x, y]; };
    for (const o of s.o) {
      if (o === 'M') g.moveTo(...p()); else if (o === 'L') g.lineTo(...p());
      else if (o === 'Q') g.quadraticCurveTo(...p(), ...p()); else if (o === 'C') g.bezierCurveTo(...p(), ...p(), ...p()); else g.closePath();
    }
  }
  /* 화면을 꽉 채우는 방식(cover)으로 그린다 */
  function cover(g, m, r) {
    const w = m.videoWidth || m.naturalWidth, h = m.videoHeight || m.naturalHeight;
    if (!w || (m.readyState !== undefined && m.readyState < 2)) return;
    const k = Math.max(r.width / w, r.height / h), sw = r.width / k, sh = r.height / k;
    g.drawImage(m, (w - sw) / 2, (h - sh) / 2, sw, sh, r.left, r.top, r.width, r.height);
  }
  const dock = viewer.parentNode.querySelector('.dock');
  function shade(g) {
    const r = dock.getBoundingClientRect(), f = g.createLinearGradient(0, r.top, 0, r.bottom);
    f.addColorStop(0, 'rgba(8,8,9,0)'); f.addColorStop(1, 'rgba(8,8,9,.66)');
    g.fillStyle = f; g.fillRect(r.left, r.top, r.width, r.height);
  }
  function bars(g) {
    for (const b of track.querySelectorAll('.part')) {
      const r = b.firstChild.getBoundingClientRect(), y = r.top, done = new DOMMatrix(b.firstChild.lastChild.style.transform).a;
      g.fillStyle = 'rgba(255,255,255,.34)'; g.fillRect(r.left, y, r.width, r.height);
      g.fillStyle = '#fff'; g.fillRect(r.left, y, r.width * done, r.height);
    }
  }
  function text(g, n) {
    const r = n.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > veil.offsetHeight) return;
    const c = getComputedStyle(n), px = parseFloat(c.fontSize), lh = parseFloat(c.lineHeight) || px * 1.5;
    g.font = `${c.fontWeight} ${px}px ${c.fontFamily}`; g.fillStyle = c.color; g.textBaseline = 'middle';
    let line = '', y = r.top + lh / 2;
    const t = [...n.childNodes].filter(x => x.nodeType === 3).map(x => x.data).join('');
    for (const w of t.split(' ')) {
      if (line && g.measureText(line + ' ' + w).width > r.width + 4) { g.fillText(line, r.left, y); line = w; y += lh; } else line += (line ? ' ' : '') + w;
    }
    g.fillText(line, r.left, y);
  }
  const TEXT = '.now span,.now b,.toggle,.item h2,.item p,.about h2,.lead,.about dt,.about small,.about dd,.contact h2,.ways span,.ways a,footer';

  let key = '';
  function drawTop() {
    if (scrollY <= 0) return;
    const W = innerWidth, H = veil.offsetHeight, d = Math.min(devicePixelRatio || 1, 2), v = viewer.getBoundingClientRect();
    const live = v.bottom > 0 && v.top < H, now = live || document.querySelector('.item.play') ? performance.now() : 0;
    const k = `${scrollY}|${W}|${now}|${letters().map(l => l.w | 0)}|${document.querySelectorAll('.item.in').length}`;
    if (k === key) return;
    key = k;
    fit(top, W * d, H * d); fit(back, W * d, H * d);
    const g = backG;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1;
    g.fillStyle = '#080809'; g.fillRect(0, 0, W, H);
    const ls = letters(), size = ls.length ? parseFloat(getComputedStyle(ls[0].el).fontSize) : 0;
    g.fillStyle = '#f2f1ef'; g.beginPath(); ls.forEach(l => letter(g, l, size)); g.fill();
    if (live) { cover(g, reel, v); shade(g, v); bars(g); }
    document.querySelectorAll('.shot').forEach(s => {
      const r = s.getBoundingClientRect();
      if (r.bottom < 0 || r.top > H) return;
      const it = s.closest('.item'); g.globalAlpha = +getComputedStyle(it).opacity;
      cover(g, it.classList.contains('play') ? s.querySelector('video') : s.querySelector('img'), r); g.globalAlpha = 1;
    });
    document.querySelectorAll(TEXT).forEach(n => text(g, n));
    const w = back.width, h = back.height;
    for (let y = 0; y < h; y++) {
      const u = 1 - (y + .5) / h;
      topG.drawImage(back, 0, Math.min(h - 1, y + h * .8 * u * u), w, 1, 0, y, w, 1);
    }
  }

  const Z = 3;
  function drawRod() {
    const part = track.querySelector('.part.on');
    if (!part) return;
    const rod = part.firstChild, w = rod.offsetWidth, h = 8, W = w * Z, H = h * Z, b = rod.getBoundingClientRect();
    if (drop.parentNode !== rod) rod.prepend(drop);
    fit(src, W, H); fit(drop, W, H);
    const v = viewer.getBoundingClientRect();
    srcG.setTransform(Z, 0, 0, Z, -b.left * Z, -(b.top + b.height / 2 - h / 2) * Z);
    srcG.fillStyle = '#111113'; srcG.fillRect(v.left, v.top, v.width, v.height);
    cover(srcG, reel, v); shade(srcG, v);
    srcG.fillStyle = 'rgba(255,255,255,.2)'; srcG.fillRect(v.left, v.top, v.width, v.height);
    const a = srcG.getImageData(0, 0, W, H), o = dropG.createImageData(W, H), r = H / 2;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const cx = clamp(x, r, W - r), dx = x - cx, dy = y - r, len = Math.hypot(dx, dy) || 1, q = clamp((len / r - .3) / .7, 0, 1) ** 2 * H * .75;
      const s = (clamp(Math.round(y - dy / len * q), 0, H - 1) * W + clamp(Math.round(x - dx / len * q), 0, W - 1)) * 4, t = (y * W + x) * 4;
      for (let c = 0; c < 3; c++) o.data[t + c] = a.data[s + c] * 1.15;
      o.data[t + 3] = 255;
    }
    dropG.putImageData(o, 0, 0);
  }
  document.documentElement.classList.add('drawn');
  return () => { drawTop(); drawRod(); };
};
