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
})();
