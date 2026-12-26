(function () {
  var root = document.documentElement;
  document.getElementById('theme').addEventListener('click', function () {
    var now = root.style.colorScheme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = now === 'dark' ? 'light' : 'dark';
    root.style.colorScheme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  var toc = document.querySelector('.toc');
  if (toc) {
    document.querySelectorAll('.prose h2[id]').forEach(function (h) {
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      toc.appendChild(a);
    });
    toc.hidden = !toc.children.length;
  }

  var chart = document.getElementById('microbatch');
  if (chart) {
    var data = [[23944, 18246], [35066, 35610], [35966, 40311]], max = 40311;
    var bars = chart.querySelectorAll('.bar');
    chart.addEventListener('change', function (e) {
      var d = data[+e.target.value];
      bars.forEach(function (b, i) {
        var text = d[i].toLocaleString('en-US');
        b.querySelector('i').style.setProperty('--w', d[i] / max * 100 + '%');
        b.querySelector('b').textContent = text;
        b.title = b.querySelector('.bl').textContent + ': ' + text;
      });
      chart.querySelector('.readout strong').textContent = (d[1] / d[0]).toFixed(2) + '×';
    });
  }

  // Token diagram: point at a token type to see what it does. Illustrative motion, not model output.
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.tokens').forEach(function (fig) {
    var cap = fig.querySelector('figcaption'), rest = cap.textContent, on = null;
    var rects = function (k) { return Array.from(fig.querySelectorAll('[data-tok=' + k + '] rect')); };
    var cls = rects('cls'), regs = rects('reg'), patches = rects('patch');
    var text = {
      cls: 'Class token: a single summary of the whole image, gathered from every patch.',
      reg: "Register tokens: four blank slots the model can use as scratch space.",
      patch: 'Patch tokens: 256 of them, one for each 14 × 14 pixel square of the image.'
    };
    function pop(el, size, delay, ms) {
      if (still.matches) return;
      el.animate([{ transform: 'scale(1)' }, { transform: 'scale(' + size + ')', opacity: 1, offset: 0.35 }, { transform: 'scale(1)' }],
        { duration: ms, delay: delay, easing: 'ease-out' });
    }
    // Lights a square from within. Its size never changes, so the gaps between squares stay clear.
    // Colors are resolved to plain rgb first: browsers can't blend from theme-dependent ones.
    function rgb(s) { return s.match(/[\d.]+/g).slice(0, 3).map(Number); }
    function glow(el, strength, delay, from, to) {
      if (still.matches) return;
      var lit = from.map(function (v, k) { return Math.round(v + (to[k] - v) * strength); });
      var rest = { fill: 'rgb(' + from + ')', opacity: 0.75 };
      el.animate([rest, { fill: 'rgb(' + lit + ')', opacity: 1, offset: 0.3 }, rest],
        { duration: 600, delay: delay, easing: 'ease-out' });
    }
    function ripple(i, reach) {
      var r = i >> 4, c = i & 15, group = patches[0].parentNode;
      var to = rgb(getComputedStyle(group).color), from = rgb(getComputedStyle(group).fill);
      patches.forEach(function (p, j) {
        var d = Math.hypot((j >> 4) - r, (j & 15) - c);
        if (d <= reach) glow(p, 1 - d / (reach + 1), d * 45, from, to);
      });
    }
    function show(k) {
      if (k === on) return;
      on = k;
      if (!k) { fig.removeAttribute('data-on'); cap.textContent = rest; return; }
      fig.setAttribute('data-on', k);
      cap.textContent = text[k];
      if (k === 'reg') regs.forEach(function (el, i) { pop(el, 1.3, i * 90, 480); });
      if (k === 'cls') {
        patches.forEach(function (p, i) { pop(p, 0.5, (15 - (i & 15) + (i >> 4)) * 22, 380); });
        pop(cls[0], 1.45, 620, 520);
      }
    }
    fig.addEventListener('pointerover', function (e) {
      var g = e.target.closest('.tok');
      if (!g) return;
      show(g.dataset.tok);
      var i = patches.indexOf(e.target);
      if (i >= 0) ripple(i, 2);
    });
    fig.querySelector('svg').addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') show(null); });
    fig.addEventListener('focusin', function (e) {
      var g = e.target.closest('.tok');
      if (!g || !g.matches(':focus-visible')) return;
      show(g.dataset.tok);
      if (g.dataset.tok === 'patch') ripple(119, 4);
    });
    fig.addEventListener('focusout', function () { show(null); });
    document.addEventListener('pointerdown', function (e) { if (!fig.contains(e.target)) show(null); });
  });
})();
