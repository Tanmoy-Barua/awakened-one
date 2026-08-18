(function () {
  var KEY = 'awakened-a11y';
  var defaults = { text: 0, contrast: false, motion: false, links: false };

  function load() {
    try {
      return Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || '{}'));
    } catch (e) {
      return Object.assign({}, defaults);
    }
  }

  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function apply(state) {
    var h = document.documentElement;
    h.classList.toggle('a11y-text-lg', state.text === 1);
    h.classList.toggle('a11y-text-xl', state.text === 2);
    h.classList.toggle('a11y-contrast', !!state.contrast);
    h.classList.toggle('a11y-motion', !!state.motion);
    h.classList.toggle('a11y-links', !!state.links);
  }

  function announce(msg) {
    var live = document.getElementById('a11y-status');
    if (!live) return;
    live.textContent = '';
    setTimeout(function () { live.textContent = msg; }, 20);
  }

  function syncButtons(state, wrap) {
    wrap.querySelectorAll('[data-a11y="text"]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(Number(btn.getAttribute('data-val')) === state.text));
    });
    wrap.querySelector('[data-a11y="contrast"]').setAttribute('aria-pressed', String(!!state.contrast));
    wrap.querySelector('[data-a11y="motion"]').setAttribute('aria-pressed', String(!!state.motion));
    wrap.querySelector('[data-a11y="links"]').setAttribute('aria-pressed', String(!!state.links));
  }

  var state = load();
  apply(state);

  var mount = document.getElementById('a11y-switch');
  if (!mount) return;

  mount.innerHTML =
    '<button type="button" class="a11y-toggle" aria-expanded="false" aria-controls="a11y-menu" aria-haspopup="true" aria-label="Accessibility options">' +
      '<span class="a11y-icon" aria-hidden="true">Aa</span>' +
    '</button>' +
    '<div class="a11y-menu" id="a11y-menu" role="dialog" aria-labelledby="a11y-title" hidden>' +
      '<p class="a11y-title" id="a11y-title">Accessibility</p>' +
      '<fieldset class="a11y-set">' +
        '<legend>Text size</legend>' +
        '<div class="a11y-row">' +
          '<button type="button" data-a11y="text" data-val="0">Default</button>' +
          '<button type="button" data-a11y="text" data-val="1">Large</button>' +
          '<button type="button" data-a11y="text" data-val="2">Larger</button>' +
        '</div>' +
      '</fieldset>' +
      '<fieldset class="a11y-set">' +
        '<legend>Display</legend>' +
        '<button type="button" class="a11y-wide" data-a11y="contrast">High contrast</button>' +
        '<button type="button" class="a11y-wide" data-a11y="motion">Reduce motion</button>' +
        '<button type="button" class="a11y-wide" data-a11y="links">Underline links</button>' +
      '</fieldset>' +
    '</div>';

  if (!document.getElementById('a11y-status')) {
    var live = document.createElement('div');
    live.id = 'a11y-status';
    live.className = 'sr-only';
    live.setAttribute('aria-live', 'polite');
    live.setAttribute('aria-atomic', 'true');
    document.body.appendChild(live);
  }

  var btn = mount.querySelector('.a11y-toggle');
  var menu = mount.querySelector('.a11y-menu');

  function closeMenu() {
    mount.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
  }

  function openMenu() {
    mount.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    menu.hidden = false;
    var first = menu.querySelector('button');
    if (first) setTimeout(function () { first.focus(); }, 0);
  }

  syncButtons(state, mount);

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (mount.classList.contains('is-open')) closeMenu();
    else openMenu();
  });

  mount.addEventListener('click', function (e) {
    var t = e.target.closest('[data-a11y]');
    if (!t) return;
    var kind = t.getAttribute('data-a11y');
    if (kind === 'text') {
      state.text = Number(t.getAttribute('data-val'));
      announce(state.text === 0 ? 'Default text size' : state.text === 1 ? 'Large text' : 'Larger text');
    } else if (kind === 'contrast') {
      state.contrast = !state.contrast;
      announce(state.contrast ? 'High contrast on' : 'High contrast off');
    } else if (kind === 'motion') {
      state.motion = !state.motion;
      announce(state.motion ? 'Motion reduced' : 'Motion on');
    } else if (kind === 'links') {
      state.links = !state.links;
      announce(state.links ? 'Links underlined' : 'Link underlines off');
    }
    save(state);
    apply(state);
    syncButtons(state, mount);
  });

  document.addEventListener('click', function (e) {
    if (!mount.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mount.classList.contains('is-open')) {
      closeMenu();
      btn.focus();
    }
    if (e.key === 'Tab' && mount.classList.contains('is-open')) {
      var items = [btn].concat(Array.prototype.slice.call(menu.querySelectorAll('button')));
      var i = items.indexOf(document.activeElement);
      if (e.shiftKey && (i <= 0)) {
        e.preventDefault();
        items[items.length - 1].focus();
      } else if (!e.shiftKey && i === items.length - 1) {
        e.preventDefault();
        items[0].focus();
      }
    }
  });
})();
