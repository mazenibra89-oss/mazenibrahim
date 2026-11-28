/*
 * Scroll-driven background: draws a WebP frame sequence on the canvas behind
 * the page, picking the frame from the scroll position. The HD poster sits on
 * top until the first frame is ready and fades out once the page is scrolled.
 */
(() => {
  const root = document.querySelector('.scroll-background');
  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d', { alpha: false });

  // Frames come from 60fps.mp4 played in reverse, so the page opens facing
  // forward. They are picked by how much moves between them: dense through
  // the head turn, sparse where the clip holds still, so frame steps match
  // scroll steps. Portrait screens get a narrower crop with fewer frames.
  const SETS = {
    landscape: { dir: 'assets/bg/d/', count: 180, width: 1600, height: 900 },
    portrait: { dir: 'assets/bg/m/', count: 100, width: 720, height: 900 },
  };
  const portraitQuery = matchMedia('(orientation: portrait)');
  const saveData = navigator.connection && navigator.connection.saveData;
  const MAX_PARALLEL = 4;

  let set = null;
  let frames = [];
  let generation = 0;
  let started = false;
  let drawn = -1;
  let current = 0;
  let target = 0;
  let maxScroll = 1;
  let rafId = 0;
  let lastTime = 0;

  // Coarse to fine: the whole scroll range is covered after a handful of
  // requests, and the frames in between fill in afterwards.
  function loadOrder(count) {
    const order = [0, count - 1];
    const seen = new Uint8Array(count);
    seen[0] = seen[count - 1] = 1;
    for (let step = 32; step >= (saveData ? 4 : 1); step >>= 1) {
      for (let i = 0; i < count; i += step) {
        if (!seen[i]) { seen[i] = 1; order.push(i); }
      }
    }
    return order;
  }

  function load() {
    const gen = generation;
    const { dir, count } = set;
    const queue = loadOrder(count);
    let active = 0;
    const pump = () => {
      while (gen === generation && active < MAX_PARALLEL && queue.length) {
        const i = queue.shift();
        const img = new Image();
        let settled = false;
        const done = (ok) => {
          if (settled) return;
          settled = true;
          active--;
          if (ok && gen === generation && img.naturalWidth) {
            frames[i] = img;
            draw();
            if (i === 0) root.classList.add('ready');
          }
          pump();
        };
        // Use the frame once it has loaded; decode() only warms it up first
        // where it works, since some Safari versions reject it at random.
        img.onload = () => {
          if (img.decode) img.decode().then(() => done(true), () => done(true));
          else done(true);
        };
        img.onerror = () => done(false);
        active++;
        img.src = dir + String(i).padStart(3, '0') + '.webp';
      }
    };
    pump();
  }

  function nearestLoaded(i) {
    for (let d = 0; d < set.count; d++) {
      if (frames[i - d]) return i - d;
      if (frames[i + d]) return i + d;
    }
    return -1;
  }

  function draw() {
    const i = nearestLoaded(Math.round(current));
    if (i < 0 || i === drawn) return;
    ctx.drawImage(frames[i], 0, 0, set.width, set.height);
    drawn = i;
  }

  // Ease toward the scroll position so wheel steps and flicks glide
  // instead of jumping several frames at once.
  function tick(now) {
    const dt = lastTime ? Math.min(64, now - lastTime) : 16.7;
    lastTime = now;
    current += (target - current) * (1 - Math.pow(0.8, dt / 16.7));
    if (Math.abs(target - current) < 0.02) current = target;
    draw();
    rafId = current === target ? 0 : requestAnimationFrame(tick);
  }

  function update() {
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    target = progress * (set.count - 1);
    root.classList.toggle('scrolled', window.scrollY > 1);
    root.classList.toggle('dimmed', window.scrollY > window.innerHeight * 0.5);
    if (!rafId) {
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  function measure() {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    update();
  }

  function chooseSet() {
    const next = SETS[portraitQuery.matches ? 'portrait' : 'landscape'];
    if (next === set) return;
    const progress = set ? current / (set.count - 1) : 0;
    set = next;
    generation++;
    frames = new Array(set.count);
    drawn = -1;
    canvas.width = set.width;
    canvas.height = set.height;
    root.classList.remove('ready');
    measure();
    current = progress * (set.count - 1);
    if (started) load();
  }

  chooseSet();
  current = target;

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('pageshow', measure);
  if (portraitQuery.addEventListener) portraitQuery.addEventListener('change', chooseSet);
  else portraitQuery.addListener(chooseSet);
  if (window.ResizeObserver) new ResizeObserver(measure).observe(document.body);
  else window.addEventListener('load', measure);

  // Start the frames once the page and its HD poster have loaded.
  const start = () => { started = true; load(); };
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
})();
