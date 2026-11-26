(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var NUM = '5521980616710';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  $('#year').textContent = new Date().getFullYear();

  // cabeçalho
  var top = $('#top');
  function onScroll() { top.classList.toggle('scrolled', window.scrollY > 24); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // menu mobile
  var burger = $('#burger'), nav = $('#nav');
  function closeMenu() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  // horário de Brasília: destaca o dia e informa se está aberto
  var H = { 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 14] };
  var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
  var wdMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  var wd = wdMap[parts.filter(function (p) { return p.type === 'weekday'; })[0].value];
  var hh = parseInt(parts.filter(function (p) { return p.type === 'hour'; })[0].value, 10) % 24;
  var row = $('.hours tr[data-days="' + wd + '"]'); if (row) row.classList.add('today');
  var hr = H[wd], on = $('#openNow');
  on.textContent = (hr && hh >= hr[0] && hh < hr[1]) ? 'Aberto agora, até ' + hr[1] + 'h.' : 'Fechado agora. Voltamos no próximo dia de atendimento.';

  // uma categoria aberta por vez
  var det = $$('.svc');
  det.forEach(function (d) {
    d.addEventListener('toggle', function () { if (d.open) det.forEach(function (o) { if (o !== d) o.open = false; }); });
  });

  // escolher tratamentos e enviar tudo de uma vez
  var picked = [];
  var tray = $('#tray'), trayGo = $('#trayGo');
  function wa(msg) { return 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(msg); }
  function renderTray() {
    var n = picked.length;
    tray.hidden = n === 0;
    document.body.classList.toggle('tray-on', n > 0);
    $('#trayCount').textContent = n;
    $('#trayLabel').textContent = n === 1 ? 'tratamento escolhido' : 'tratamentos escolhidos';
    if (n) trayGo.href = wa('Olá! Vim pelo site da Sueli Estética e tenho interesse em: ' + picked.join('; ') + '. Gostaria de agendar uma avaliação.');
  }
  $$('.chip').forEach(function (c) {
    c.setAttribute('role', 'button'); c.setAttribute('aria-pressed', 'false');
    c.addEventListener('click', function (e) {
      e.preventDefault();
      var item = c.getAttribute('data-item'), i = picked.indexOf(item);
      if (i > -1) { picked.splice(i, 1); c.setAttribute('aria-pressed', 'false'); }
      else { picked.push(item); c.setAttribute('aria-pressed', 'true'); }
      renderTray();
    });
    c.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); c.click(); } });
  });
  $('#trayClear').addEventListener('click', function () {
    picked = []; $$('.chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); }); renderTray();
  });

  // botões magnéticos (só com mouse)
  if (fine && !reduce) {
    $$('[data-magnet]').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.18, y = (e.clientY - r.top - r.height / 2) * 0.25;
        b.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  // foto do hero em 3D que segue o mouse
  var tilt = $('#tilt');
  if (tilt && fine && !reduce) {
    var hero = $('.hero');
    hero.addEventListener('pointermove', function (e) {
      var r = tilt.getBoundingClientRect();
      var nx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth, ny = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      tilt.style.setProperty('--ry', (nx * 16).toFixed(2) + 'deg');
      tilt.style.setProperty('--rx', (-ny * 12).toFixed(2) + 'deg');
    });
    hero.addEventListener('pointerleave', function () { tilt.style.setProperty('--ry', '0deg'); tilt.style.setProperty('--rx', '0deg'); });
  }

  // pétalas 3D caindo no hero
  function petals() {
    var canvas = $('#petals');
    if (!canvas || !window.THREE) return;
    var T = THREE, renderer;
    try { renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); } catch (e) { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;

    var scene = new T.Scene();
    var cam = new T.PerspectiveCamera(35, 1, 0.1, 60); cam.position.set(0, 0, 12);

    // ambiente de estúdio para os reflexos
    var env = new T.Scene();
    [[14, 8, -8, 5, 6, '#ffffff', 1.6], [10, 10, 9, 1, 3, '#ffd9dd', 1.1], [16, 4, 0, -7, 2, '#c05a78', .7], [20, 20, 0, 0, -10, '#5a1830', .6]].forEach(function (p) {
      var m = new T.Mesh(new T.PlaneGeometry(p[0], p[1]), new T.MeshBasicMaterial({ color: new T.Color(p[5]).multiplyScalar(p[6]), side: T.DoubleSide }));
      m.position.set(p[2], p[3], p[4]); m.lookAt(0, 0, 0); env.add(m);
    });
    scene.environment = new T.PMREMGenerator(renderer).fromScene(env, 0.02).texture;
    scene.add(new T.AmbientLight('#ffffff', 0.3));
    var key = new T.DirectionalLight('#fff1f1', 1.1); key.position.set(4, 6, 8); scene.add(key);

    // pétala: plano curvado em forma de concha, com contorno de pétala
    var geo = new T.PlaneGeometry(1, 1.4, 14, 20), pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), y = pos.getY(i), t = (y + 0.7) / 1.4;
      var w = 0.42 + 0.58 * Math.sin(Math.PI * Math.pow(t, 0.75));
      x *= w; pos.setX(i, x);
      pos.setZ(i, x * x * 1.4 + (t - 0.4) * (t - 0.4) * 0.35);
    }
    geo.computeVertexNormals();
    var tones = ['#6A1B38', '#7B2540', '#8A2E50', '#A04462', '#C9708F'];
    var mats = tones.map(function (c, i) { return new T.MeshPhysicalMaterial({ color: c, roughness: i === 4 ? 0.4 : 0.34, clearcoat: 0.6, clearcoatRoughness: 0.2, side: T.DoubleSide }); });

    var N = window.innerWidth < 700 ? 9 : 16, list = [];
    function seed(p, first) {
      var d = p.userData;
      d.x = (Math.random() - 0.5) * 20; d.z = -5 + Math.random() * 6;
      d.y = first ? (Math.random() - 0.5) * 14 : 8 + Math.random() * 3;
      d.sp = 0.25 + Math.random() * 0.4; d.sway = 0.3 + Math.random() * 0.6; d.ph = Math.random() * 6.28;
      d.rx = (Math.random() - 0.5) * 1.2; d.ry = (Math.random() - 0.5) * 1.2; d.rz = (Math.random() - 0.5) * 0.8;
      var s = 0.28 + Math.random() * 0.4; p.scale.setScalar(window.innerWidth < 700 ? s * 0.7 : s);
    }
    for (var k = 0; k < N; k++) {
      var m = new T.Mesh(geo, mats[Math.floor(Math.random() * mats.length)]);
      m.userData = {}; seed(m, true); m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      scene.add(m); list.push(m);
    }

    var hero = canvas.parentElement, vis = true, tx = 0, mx = 0;
    function size() { var w = hero.clientWidth, h = hero.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    size(); window.addEventListener('resize', size);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe(hero);
    window.addEventListener('pointermove', function (e) { tx = (e.clientX / window.innerWidth - 0.5) * 2; }, { passive: true });

    var last = performance.now();
    function frame(now) {
      requestAnimationFrame(frame);
      if (!vis) { last = now; return; }
      var dt = Math.min((now - last) / 1000, 0.05); last = now;
      mx += (tx - mx) * 0.04; cam.position.x = mx * 0.8;
      var t = now / 1000;
      list.forEach(function (p) {
        var d = p.userData;
        if (!reduce) {
          d.y -= d.sp * dt;
          p.position.set(d.x + Math.sin(t * 0.6 + d.ph) * d.sway, d.y, d.z);
          p.rotation.x += d.rx * dt; p.rotation.y += d.ry * dt; p.rotation.z += d.rz * dt;
          if (d.y < -8) seed(p, false);
        } else p.position.set(d.x, d.y, d.z);
      });
      renderer.render(scene, cam);
    }
    requestAnimationFrame(frame);
  }
  if (window.THREE) petals(); else window.addEventListener('load', petals);
})();
