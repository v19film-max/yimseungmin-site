(() => {
  const W = window.WORKS, $ = s => document.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const line = w => [w.artist, w.type].filter(Boolean).join(' · ');
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  document.documentElement.classList.add('js');

  /* 이름: 재생선 가까운 글자만 넓어지고 나머지는 좁아져, 전체 폭은 늘 화면에 딱 맞는다 */
  const nameEl = $('.name');
  let rows = [], shown = 0, over = -1;
  const setW = (el, w) => { el.style.fontVariationSettings = `"wdth" ${w.toFixed(1)},"wght" 700`; };
  function layoutName() {
    nameEl.textContent = '';
    nameEl.style.fontSize = '100px';
    const words = ['YIMSEUNGMIN'];
    rows = words.map(word => {
      const row = document.createElement('span');
      row.className = 'row'; row.setAttribute('aria-hidden', 'true');
      const letters = [...word].map(c => {
        const el = document.createElement('i');
        if (c === ' ') el.style.width = '.12em'; else el.textContent = c;
        row.append(el);
        return { el, space: c === ' ' };
      });
      nameEl.append(row);
      letters.forEach(l => {
        if (l.space) { l.a = .12; l.b = 0; return; }
        setW(l.el, 50); const lo = l.el.getBoundingClientRect().width / 100;
        setW(l.el, 150); const hi = l.el.getBoundingClientRect().width / 100;
        l.b = (hi - lo) / 100; l.a = lo - 50 * l.b;
      });
      return { row, letters };
    });
    const width = nameEl.clientWidth;
    rows.forEach((r, i) => {
      const mid = 108;
      r.need = r.letters.reduce((s, l) => s + l.a + l.b * mid, 0);
    });
    const size = width / Math.max(...rows.map(r => r.need)) * .985;
    nameEl.style.fontSize = size + 'px';
    rows.forEach(r => { r.room = width / size * .985; });
    drawName();
  }
  function drawName() {
    rows.forEach(({ letters, room }) => {
      const n = letters.length;
      const g = letters.map((l, i) => l.space ? 0 : Math.exp(-(((i + .5) / n - shown) ** 2) / .012));
      const fixed = letters.reduce((s, l) => s + l.a, 0);
      const perW = letters.reduce((s, l) => s + l.b, 0);
      const solve = peak => (room - fixed - letters.reduce((s, l, i) => s + l.b * peak * g[i], 0)) / perW;
      let peak = 96, base = solve(peak);
      if (base < 50) { const b0 = solve(0); peak *= (b0 - 50) / (b0 - base); base = 50; }
      letters.forEach((l, i) => { if (!l.space) setW(l.el, l.w = clamp(base + peak * g[i], 50, 150)); });
    });
  }

  /* 쇼릴: 한 편의 영상. 구간표의 시작 시각은 24fps 컷 경계다. 영상을 바꾸면 이 표도 함께 고친다 */
  const REEL = [['cheer', 0], ['onward', 120], ['best-one', 246], ['the-answer', 361], ['hui', 478], ['victor', 600], ['borderless', 761]];
  const segs = REEL.map(([id, f], i) => ({ w: W.find(w => w.id === id), from: f / 24, to: (REEL[i + 1] || [0, 922])[1] / 24 }));
  const viewer = $('.viewer'), toggle = $('.toggle'), player = $('.player');
  let current = -1, visible = true, playing = !calm;
  const reel = document.createElement('video');
  reel.muted = reel.loop = reel.playsInline = true; reel.setAttribute('muted', ''); reel.setAttribute('playsinline', '');
  reel.preload = 'auto'; reel.poster = 'assets/reel.jpg?v=2';
  reel.src = matchMedia('(max-width: 760px)').matches ? 'assets/reel-mobile.mp4?v=2' : 'assets/reel.mp4?v=2';
  viewer.append(reel);
  const track = $('.track');
  const parts = segs.map(({ w }, i) => {
    const b = el('button', 'part'); b.type = 'button'; b.setAttribute('aria-label', `Replay ${w.title}`);
    b.append(el('i'));
    b.addEventListener('click', () => { if (!calm) playing = true; label(); jump(i); });
    track.append(b);
    return b;
  });
  function jump(i) { reel.currentTime = segs[i].from + .02; runReel(); paint(); }
  function show(i) {
    if (i === current) return;
    current = i;
    const { w } = segs[i];
    $('.now-artist').textContent = w.artist;
    $('.now-title').textContent = w.title;
    viewer.setAttribute('aria-label', `Play ${w.title}`);
  }
  /* 돌려주는 값: 전체 막대에서 지금 위치(0~1) */
  function paint() {
    const t = reel.currentTime, i = Math.max(0, segs.filter(s => t >= s.from - .001).length - 1);
    const p = clamp((t - segs[i].from) / (segs[i].to - segs[i].from), 0, 1);
    show(i);
    parts.forEach((b, n) => { b.firstChild.style.transform = `scaleX(${n < i ? 1 : n > i ? 0 : p})`; });
    return (i + p) / segs.length;
  }
  function runReel() {
    if (playing && visible && !player.open) reel.play().catch(() => {}); else reel.pause();
  }

  /* 크롬 계열은 브라우저 필터로, 나머지(아이폰, 사파리)는 glass.js가 직접 그려서 같은 유리를 만든다 */
  const bends = /Chrome\//.test(navigator.userAgent);
  const paintGlass = !bends && window.drawnGlass({ veil: $('.veil'), bead: $('.track-glass'), track, reel, viewer, letters: () => rows.flatMap(r => r.letters) });

  let last = 0;
  function tick(t) {
    const dt = Math.min(50, t - last); last = t;
    if (visible && !player.open) {
      const at = paint();
      /* 이름은 쇼릴 진행을 따라 넓어지고, 이름 위에 커서를 올리면 커서를 따라간다 */
      const to = over >= 0 ? over : at, d = to - shown;
      if (Math.abs(d) > .0004) { shown = calm ? to : shown + d * (1 - Math.exp(-dt / 130)); drawName(); }
    }
    paintGlass && paintGlass();
    requestAnimationFrame(tick);
  }
  nameEl.addEventListener('pointermove', e => {
    const r = nameEl.getBoundingClientRect();
    over = clamp((e.clientX - r.left) / r.width, 0, 1);
  });
  ['pointerleave', 'pointercancel'].forEach(t => nameEl.addEventListener(t, () => { over = -1; }));
  /* 재생바: 커서를 올린 칸만 유리가 되고, 옆 칸으로 가면 유리도 미끄러진다 */
  const bead = $('.track-glass');
  function hold(b) {
    bead.classList.toggle('jump', !bead.classList.contains('on'));
    bead.style.setProperty('--x', `${b.offsetLeft + b.offsetWidth / 2}px`);
    bead.offsetWidth; bead.classList.add('on');
  }
  parts.forEach(b => b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hold(b); }));
  track.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') bead.classList.remove('on'); });
  /* 손가락: 누르면 그 칸이 유리가 되고, 좌우로 끌다 놓은 칸부터 재생한다 */
  let from = -1, at = -1, fade;
  const under = x => parts.reduce((n, b, i) => {
    const r = b.getBoundingClientRect(), d = Math.abs(x - r.left - r.width / 2);
    return d < n.d ? { i, d } : n;
  }, { i: 0, d: 1e9 }).i;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') return;
    clearTimeout(fade); from = at = under(e.clientX); bead.classList.add('held'); hold(parts[at]);
  });
  track.addEventListener('pointermove', e => {
    if (from < 0 || e.pointerType === 'mouse') return;
    const i = under(e.clientX); if (i !== at) { at = i; hold(parts[i]); }
  });
  const release = e => {
    if (from < 0) return;
    if (e.type === 'pointerup' && at !== from) { if (!calm) playing = true; label(); jump(at); }
    from = -1; bead.classList.remove('held');
    fade = setTimeout(() => bead.classList.remove('on'), 420);
  };
  track.addEventListener('pointerup', release); track.addEventListener('pointercancel', release);
  viewer.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    jump((current + step + segs.length) % segs.length);
  });
  viewer.addEventListener('click', () => open(segs[current].w));
  const label = () => { toggle.textContent = playing ? 'PAUSE' : 'PLAY'; };
  toggle.addEventListener('click', () => { playing = !playing; label(); runReel(); });
  label();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; runReel(); }).observe(viewer);

  new IntersectionObserver(([e]) => $('.bar').classList.toggle('past', !e.isIntersecting), { rootMargin: '-84px 0px 0px 0px' }).observe(nameEl);

  /* 작품 목록 */
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  W.forEach(w => {
    const b = el('button', 'item'); b.type = 'button';
    const shot = el('div', 'shot');
    const img = new Image(); img.loading = 'lazy'; img.alt = ''; img.src = `assets/thumb-${w.id}.jpg`; shot.append(img);
    const txt = el('div', 'txt');
    txt.append(el('h2', '', w.title), el('p', '', line(w)), el('p', 'role', w.role));
    if (w.award) txt.append(el('p', 'award', w.award));
    b.append(shot, txt);
    if (w.clip && !calm && matchMedia('(hover: hover)').matches) {
      let v;
      const on = () => {
        if (!v) { v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.src = `assets/${w.id}.mp4`; v.addEventListener('playing', () => b.classList.add('play')); shot.append(v); }
        v.currentTime = 0; v.play().catch(() => {});
      };
      const off = () => { b.classList.remove('play'); v && v.pause(); };
      b.addEventListener('pointerenter', on); b.addEventListener('pointerleave', off);
    }
    b.addEventListener('click', () => open(w));
    $('.work').append(b);
    seen.observe(b);
  });

  /* 재생 창 */
  const screen = $('.screen');
  function open(w) {
    screen.textContent = '';
    let v;
    if (w.youtube) {
      v = el('iframe');
      v.src = `https://www.youtube-nocookie.com/embed/${w.youtube}?autoplay=1&rel=0&playsinline=1`;
      v.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      v.referrerPolicy = 'strict-origin-when-cross-origin'; v.title = w.title;
    } else {
      v = el('video');
      v.src = w.film; v.controls = v.autoplay = v.playsInline = true; v.poster = `assets/thumb-${w.id}.jpg`;
    }
    screen.append(v);
    $('.player-type').textContent = `${w.type} · ${w.year}`;
    $('#player-title').textContent = w.title;
    $('.player-artist').textContent = w.artist;
    $('.player-role b').textContent = w.role;
    const credits = $('.credits'); credits.textContent = '';
    w.credits.forEach(([k, names]) => {
      const row = el('div', names ? '' : 'group');
      row.append(el('dt', '', k));
      if (names) {
        const dd = el('dd');
        names.split(/(YIM SEUNG ?MIN|SEUNG ?MIN YIM)/i).forEach((part, n) => dd.append(n % 2 ? el('b', '', part) : part));
        row.append(dd);
      }
      credits.append(row);
    });
    player.showModal();
    document.documentElement.style.overflow = 'hidden';
    player.scrollTop = 0;
    runReel();
    if (location.hash !== '#' + w.id) history.pushState({ work: 1 }, '', '#' + w.id);
  }
  const fromHash = () => W.find(w => '#' + w.id === location.hash);
  player.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    setTimeout(() => { if (!player.open) screen.textContent = ''; }, calm ? 0 : 320);
    if (fromHash()) { if (history.state && history.state.work) history.back(); else history.replaceState(null, '', location.pathname); }
    runReel();
  });
  $('.close').addEventListener('click', () => player.close());
  player.addEventListener('click', e => { if (e.target === player || e.target.className === 'player-in' || e.target.className === 'player-top') player.close(); });
  addEventListener('popstate', () => { const w = fromHash(); if (w && !player.open) open(w); else if (!w && player.open) player.close(); });

  /* 유리: 뒤 화면을 실제로 휘게 한다. 굴절을 지원하지 않는 브라우저(사파리 등)는 흐림만 쓴다 */
  function bend(id, cols, w, h, power, at) {
    const c = document.createElement('canvas'); c.width = cols; c.height = h;
    const g = c.getContext('2d'), d = g.createImageData(cols, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < cols; x++) {
      const [dx, dy] = at(x + .5, y + .5), i = (y * cols + x) * 4;
      d.data[i] = 127.5 + dx * 127; d.data[i + 1] = 127.5 + dy * 127; d.data[i + 2] = 128; d.data[i + 3] = 255;
    }
    g.putImageData(d, 0, 0);
    document.getElementById(id)?.closest('svg').remove();
    document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" width="${w}" height="${h}" preserveAspectRatio="none" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="${power * 2}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation=".6"/></filter></svg>`);
  }
  const veil = $('.veil');
  function glass() {
    const t = $('.track-glass'), w = t.offsetWidth, h = t.offsetHeight, r = h / 2;
    bend('bend-track', w, w, h, h * .75, (x, y) => {
      const cx = clamp(x, r, w - r), dx = x - cx, dy = y - r, len = Math.hypot(dx, dy) || 1;
      const k = clamp((len / r - .3) / .7, 0, 1) ** 2;
      return [-dx / len * k, -dy / len * k];
    });
    /* 상단: 아래 끝에서는 휘는 양이 0이라 경계 없이 이어지고, 위로 갈수록 말려 올라간다 */
    const H = veil.offsetHeight;
    bend('bend-top', 4, innerWidth, H, H * .8, (x, y) => [0, (1 - y / H) ** 2]);
    document.documentElement.classList.add('bent');
  }
  const scrolled = () => veil.style.setProperty('--on', clamp(scrollY / 22, 0, 1));
  addEventListener('scroll', scrolled, { passive: true }); scrolled();

  let lastWidth = 0;
  const relayout = () => { if (innerWidth !== lastWidth) { lastWidth = innerWidth; layoutName(); if (bends) glass(); } };
  addEventListener('resize', relayout);
  relayout(); paint(); runReel();
  document.fonts.load('700 100px "Anybody"', 'YIMSEUNG').then(layoutName);
  requestAnimationFrame(t => { last = t; requestAnimationFrame(tick); });
  if (fromHash()) open(fromHash());
})();
