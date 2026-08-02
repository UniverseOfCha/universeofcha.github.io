// Sang & Sucre — icônes Lucide + lecteur PDF intégré (PDF.js)
(function () {
  // icônes
  if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
  // année
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  // ---- lecteur PDF ----
  var reader = document.getElementById('reader');
  if (!reader) return;
  var canvas = document.getElementById('pdfcanvas');
  var stage = document.getElementById('stage');
  var loading = document.getElementById('loading');
  var fallback = document.getElementById('fallback');
  var pnum = document.getElementById('pnum');
  var pcount = document.getElementById('pcount');

  function fail(err) {
    if (loading) loading.hidden = true;
    if (fallback) fallback.hidden = false;
    if (err) console.warn('Lecteur PDF :', err);
  }
  if (!window.pdfjsLib) { fail('pdf.js non chargé'); return; }

  pdfjsLib.GlobalWorkerOptions.workerSrc = 'lib/pdfjs/pdf.worker.min.js';

  var url = reader.getAttribute('data-pdf') || 'portfolio.pdf';
  var ctx = canvas.getContext('2d');
  var pdfDoc = null, pageNum = 1, zoom = 1, rendering = false, pending = null;

  function fitScale(page) {
    var vp = page.getViewport({ scale: 1 });
    var avail = (stage.clientWidth || 800) - 36;
    return Math.max(0.2, Math.min(avail / vp.width, 1.6));
  }

  function render(num) {
    rendering = true;
    pdfDoc.getPage(num).then(function (page) {
      var eff = fitScale(page) * zoom;
      var vp = page.getViewport({ scale: eff });
      var ratio = window.devicePixelRatio || 1;
      canvas.width = Math.floor(vp.width * ratio);
      canvas.height = Math.floor(vp.height * ratio);
      canvas.style.width = Math.floor(vp.width) + 'px';
      canvas.style.height = Math.floor(vp.height) + 'px';
      var transform = ratio !== 1 ? [ratio, 0, 0, ratio, 0, 0] : null;
      page.render({ canvasContext: ctx, viewport: vp, transform: transform }).promise.then(function () {
        rendering = false;
        if (pending !== null) { var p = pending; pending = null; render(p); }
      });
    }).catch(fail);
    if (pnum) pnum.textContent = num;
  }
  function queue(num) { if (rendering) pending = num; else render(num); }

  pdfjsLib.getDocument(url).promise.then(function (pdf) {
    pdfDoc = pdf;
    if (pcount) pcount.textContent = pdf.numPages;
    if (loading) loading.hidden = true;
    render(pageNum);
  }).catch(fail);

  function on(id, fn) { var el = document.getElementById(id); if (el) el.addEventListener('click', fn); }
  on('prev', function () { if (pdfDoc && pageNum > 1) { pageNum--; queue(pageNum); } });
  on('next', function () { if (pdfDoc && pageNum < pdfDoc.numPages) { pageNum++; queue(pageNum); } });
  on('zoomin', function () { if (pdfDoc) { zoom = Math.min(zoom * 1.25, 3); queue(pageNum); } });
  on('zoomout', function () { if (pdfDoc) { zoom = Math.max(zoom / 1.25, 0.5); queue(pageNum); } });

  // flèches clavier quand le lecteur est visible
  document.addEventListener('keydown', function (e) {
    if (!pdfDoc) return;
    var r = reader.getBoundingClientRect();
    var visible = r.top < window.innerHeight && r.bottom > 0;
    if (!visible) return;
    if (e.key === 'ArrowLeft' && pageNum > 1) { pageNum--; queue(pageNum); }
    if (e.key === 'ArrowRight' && pageNum < pdfDoc.numPages) { pageNum++; queue(pageNum); }
  });

  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (pdfDoc) queue(pageNum); }, 200); });
})();
