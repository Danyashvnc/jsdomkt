const init = (el, step = 0, emoji) => {
    const t = el.querySelector('.thumb');
    const f = el.querySelector('.fill');
    const v = t.querySelector('.value');
    const e = t.querySelector('span');
    let dragging = false;

    const set = x => {
      const r = el.getBoundingClientRect();
      x = Math.max(0, Math.min(x - r.left, r.width));
      let p = x / r.width;
      let val = p * 100;
      if (step) {
        val = Math.round(val / step) * step;
        p = val / 100;
      }
      t.style.left = p * 100 + '%';
      f.style.width = p * 100 + '%';
      v.textContent = step ? val : Math.round(val) + '%';
      if (emoji) e.textContent = emoji(val);
    };

    const startDrag = e => {
      if (e.button !== 0) return;
      e.preventDefault();
      dragging = true;
    };

    t.addEventListener('mousedown', startDrag);

    document.addEventListener('mousemove', e => {
      if (!dragging) return;
      set(e.clientX);
    });

    document.addEventListener('mouseup', () => dragging = false);

    el.addEventListener('click', e => {
      if (e.button !== 0) return;
      set(e.clientX);
    });

    el.addEventListener('contextmenu', e => e.preventDefault());

    set(0);
  };

  init(s1);
  init(s2, 10, v => v == 100 ? '🤯' : v >= 50 ? '🙂' : '😴');

  for (let i = 0; i <= 100; i += 10) {
    const d = document.createElement('div');
    d.className = 'tick';
    d.style.left = i + '%';
    s2.querySelector('.ticks').append(d);
  }