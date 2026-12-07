/* Sri Sri Tattva · Propuesta CRO — interacciones del mockup (sin dependencias, sin almacenamiento) */
(function () {
  var qs = new URLSearchParams(location.search);
  if (qs.get('embed') === '1') document.body.classList.add('embed');
  if (qs.get('mejoras') === '1') document.body.classList.add('show-mejoras');

  // Overlay "Ver mejoras"
  var btn = document.getElementById('mejorasBtn');
  if (btn) {
    var n = document.querySelectorAll('[data-mejora]').length;
    btn.querySelector('.dot').textContent = n;
    var sync = function () {
      document.getElementById('mejorasTxt').textContent =
        document.body.classList.contains('show-mejoras') ? 'Ocultar mejoras' : 'Ver mejoras';
    };
    btn.addEventListener('click', function () { document.body.classList.toggle('show-mejoras'); sync(); });
    sync();
  }

  // ---------- PDP: selector de presentación y pack ----------
  var PRICES = window.PDP_PRICES; // {"50 g":[67,181,322], ...}
  var FREE = window.FREE_SHIP || 599;
  var fmt = function (v) { return '$' + v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  if (!PRICES) return;

  var state = { size: Object.keys(PRICES)[0], pack: 0, qty: 1 };
  var PACKS = [1, 3, 6];
  var PACK_NAMES = ['Individual', 'Pack de 3', 'Pack de 6'];

  function render() {
    var p = PRICES[state.size];
    document.querySelectorAll('[data-size]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.size === state.size);
    });
    document.querySelectorAll('[data-pack]').forEach(function (el) {
      var i = +el.dataset.pack, full = p[0] * PACKS[i], price = p[i], save = full - price;
      el.classList.toggle('on', i === state.pack);
      el.querySelector('.pp').textContent = fmt(price);
      el.querySelector('.pu').textContent = fmt(price / PACKS[i]) + ' c/u';
      var s = el.querySelector('.ps');
      if (s) s.textContent = save > 0.5 ? 'Ahorras ' + fmt(save) + ' (' + Math.round(save / full * 100) + '%)' : 'Precio regular';
    });
    var price = p[state.pack];
    document.querySelectorAll('[data-price]').forEach(function (el) { el.textContent = fmt(price); });
    document.querySelectorAll('[data-sel]').forEach(function (el) { el.textContent = state.size + ' · ' + PACK_NAMES[state.pack]; });
  }
  document.querySelectorAll('[data-size]').forEach(function (b) {
    b.addEventListener('click', function () { state.size = b.dataset.size; render(); });
  });
  document.querySelectorAll('[data-pack]').forEach(function (b) {
    b.addEventListener('click', function () { state.pack = +b.dataset.pack; render(); });
  });
  render();

  // ---------- Carrito (drawer) ----------
  var drawer = document.getElementById('cart');
  var veil = document.getElementById('veil');
  var line = null;
  function openCart() {
    var p = PRICES[state.size][state.pack];
    line = { name: window.PDP_NAME, sel: state.size + ' · ' + PACK_NAMES[state.pack], price: p, qty: 1, pack: state.pack };
    paintCart();
    drawer.classList.add('open'); veil.classList.add('open');
    document.querySelectorAll('.hdr .n').forEach(function (n) { n.textContent = '1'; });
  }
  function paintCart() {
    var total = line.price * line.qty;
    drawer.querySelector('[data-c-name]').textContent = line.name;
    drawer.querySelector('[data-c-sel]').textContent = line.sel;
    drawer.querySelector('[data-c-price]').textContent = fmt(total);
    drawer.querySelector('[data-c-qty]').textContent = line.qty;
    drawer.querySelectorAll('[data-c-total]').forEach(function (e) { e.textContent = fmt(total) + ' MXN'; });
    var left = FREE - total, bar = drawer.querySelector('.ship-bar i'), msg = drawer.querySelector('[data-ship-msg]');
    bar.style.width = Math.min(100, total / FREE * 100) + '%';
    msg.innerHTML = left > 0 ? 'Te faltan <b>' + fmt(left) + '</b> para el <b>envío gratis</b>'
                             : '¡Listo! Tu pedido tiene <b>envío gratis</b>';
    drawer.querySelector('[data-c-ship]').textContent = left > 0 ? 'Desde $XX' : 'Gratis';
    // Sugerencia de subir a pack
    var up = drawer.querySelector('[data-upsell]');
    if (line.pack < 2) {
      var nx = line.pack + 1, p = PRICES[state.size], extra = p[nx] - line.price, save = p[0] * PACKS[nx] - p[nx];
      up.style.display = '';
      up.querySelector('[data-up-t]').innerHTML = 'Cambia a <b>' + PACK_NAMES[nx] + '</b> por ' + fmt(extra) + ' más y ahorra ' + fmt(save);
      up.querySelector('button').onclick = function () {
        state.pack = nx; render();
        line.pack = nx; line.price = p[nx]; line.sel = state.size + ' · ' + PACK_NAMES[nx]; paintCart();
      };
    } else up.style.display = 'none';
  }
  function closeCart() { drawer.classList.remove('open'); veil.classList.remove('open'); }
  document.querySelectorAll('[data-add]').forEach(function (b) { b.addEventListener('click', openCart); });
  document.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeCart); });
  drawer.querySelector('[data-inc]').addEventListener('click', function () { line.qty++; paintCart(); });
  drawer.querySelector('[data-dec]').addEventListener('click', function () { if (line.qty > 1) { line.qty--; paintCart(); } });
  if (qs.get('carrito') === '1') openCart();

  // Barra fija de compra: aparece cuando el botón principal sale de pantalla
  var sticky = document.getElementById('sticky'), main = document.getElementById('mainAdd');
  if (sticky && main && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { sticky.classList.toggle('show', !e[0].isIntersecting && e[0].boundingClientRect.top < 0); })
      .observe(main);
  }
})();
