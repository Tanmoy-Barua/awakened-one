(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var starsContainer = document.getElementById('stars');
  if (starsContainer) {
    var starCount = reduceMotion ? 0 : (window.innerWidth < 600 ? 40 : 80);
    for (var i = 0; i < starCount; i++) {
      var s = document.createElement('div');
      s.className = 'star';
      s.style.left = Math.random() * 100 + '%';
      s.style.top = Math.random() * 70 + '%';
      s.style.animationDelay = Math.random() * 4 + 's';
      s.style.width = s.style.height = Math.random() * 1.6 + 1 + 'px';
      starsContainer.appendChild(s);
    }
  }

  var nav = document.getElementById('nav');
  var sections = document.querySelectorAll('main section[id]');
  var navLinks = document.querySelectorAll('.nav-inner a');
  var hashNav = nav && nav.getAttribute('data-hash-nav') === 'true';

  function onScroll() {
    if (!nav) return;
    if (!nav.classList.contains('nav-solid')) {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    }
    if (!hashNav) return;
    var y = window.scrollY + 140;
    var current = '';
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= y) current = sections[i].id;
    }
    navLinks.forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var hash = href.indexOf('#') >= 0 ? href.slice(href.indexOf('#')) : '';
      var on = hash === '#' + current;
      if (on) a.setAttribute('aria-current', 'location');
      else if (a.getAttribute('aria-current') === 'location') a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var revealEls = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('site-menu');
  function setMenuOpen(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-locked', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open && window.innerWidth <= 720) {
      var first = menu && menu.querySelector('a');
      if (first) setTimeout(function () { first.focus(); }, 0);
    } else if (!open && menu && (document.activeElement === toggle || menu.contains(document.activeElement))) {
      toggle.focus();
    }
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenuOpen(!nav.classList.contains('is-open'));
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenuOpen(false); });
    });
    nav.addEventListener('click', function (e) {
      if (e.target === nav) setMenuOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        e.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !nav.classList.contains('is-open') || window.innerWidth > 720) return;
      var items = [toggle].concat(Array.prototype.slice.call(menu.querySelectorAll('a')));
      var i = items.indexOf(document.activeElement);
      if (e.shiftKey) {
        if (i <= 0) {
          e.preventDefault();
          items[items.length - 1].focus();
        }
      } else if (i === items.length - 1) {
        e.preventDefault();
        items[0].focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 720) {
        nav.classList.remove('is-open');
        document.body.classList.remove('nav-locked');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  var nodes = Array.prototype.slice.call(document.querySelectorAll('.wheel-node'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.path-chips [data-index]'));
  if (!nodes.length && !chips.length) return;

  var panel = {
    group: document.getElementById('panelGroup'),
    pali: document.getElementById('panelPali'),
    title: document.getElementById('panelTitle'),
    desc: document.getElementById('panelDesc')
  };
  if (!panel.group) return;

  function pathSource(i) {
    return document.querySelector('#pathData [data-path="' + i + '"]');
  }

  function setActive(i, moveFocus) {
    var src = pathSource(i);
    if (!src) return;
    panel.group.textContent = src.querySelector('.g').textContent;
    panel.group.style.color = src.getAttribute('data-color');
    panel.pali.textContent = src.querySelector('.notranslate').textContent;
    panel.title.textContent = src.querySelector('h3').textContent;
    panel.desc.textContent = src.querySelector('p').textContent;
    nodes.forEach(function (n, idx) {
      n.classList.toggle('is-active', idx === i);
    });
    chips.forEach(function (c, idx) {
      var on = idx === i;
      c.setAttribute('aria-checked', on ? 'true' : 'false');
      c.setAttribute('tabindex', on ? '0' : '-1');
    });
    if (moveFocus && chips[i]) chips[i].focus();
  }

  nodes.forEach(function (g, i) {
    g.addEventListener('click', function () { setActive(i, false); });
  });

  chips.forEach(function (btn, i) {
    if (i !== 0) btn.setAttribute('tabindex', '-1');
    btn.addEventListener('click', function () { setActive(i, false); });
    btn.addEventListener('keydown', function (ev) {
      var next = i;
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
        ev.preventDefault();
        next = (i + 1) % chips.length;
      } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        next = (i + chips.length - 1) % chips.length;
      } else if (ev.key === 'Home') {
        ev.preventDefault();
        next = 0;
      } else if (ev.key === 'End') {
        ev.preventDefault();
        next = chips.length - 1;
      } else {
        return;
      }
      setActive(next, true);
    });
  });
})();
