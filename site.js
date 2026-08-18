(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var starsContainer = document.getElementById('stars');
  if (starsContainer) {
    var starCount = reduceMotion ? 0 : (window.innerWidth < 600 ? 40 : 80);
    var fallCount = reduceMotion ? 0 : (window.innerWidth < 600 ? 4 : 8);
    for (var i = 0; i < starCount; i++) {
      var s = document.createElement('div');
      var isFalling = i < fallCount;
      s.className = isFalling ? 'star star-fall' : 'star';
      s.style.left = Math.random() * 100 + '%';
      s.style.top = (isFalling ? Math.random() * 35 : Math.random() * 70) + '%';
      if (isFalling) {
        s.style.animationDuration = (2.5 + Math.random() * 2.5).toFixed(1) + 's';
        s.style.animationDelay = (Math.random() * 12).toFixed(1) + 's';
        s.style.width = s.style.height = (Math.random() * 1.2 + 2) + 'px';
      } else {
        s.style.animationDelay = Math.random() * 4 + 's';
        s.style.width = s.style.height = Math.random() * 1.6 + 1 + 'px';
      }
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

  var petals = Array.prototype.slice.call(document.querySelectorAll('.wheel-petal'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.path-chips [data-index]'));
  if (!petals.length && !chips.length) return;

  var panelEl = document.getElementById('wheelPanel');
  var panelPrompt = document.getElementById('panelPrompt');
  var panelBody = document.getElementById('panelBody');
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
    if (panelEl) {
      panelEl.classList.remove('is-updating');
      void panelEl.offsetWidth;
      panelEl.classList.add('is-updating', 'has-selection');
    }
    if (panelPrompt) panelPrompt.hidden = true;
    if (panelBody) panelBody.hidden = false;
    panel.group.textContent = src.querySelector('.g').textContent;
    panel.group.style.color = src.getAttribute('data-color');
    panel.pali.textContent = src.querySelector('.notranslate').textContent;
    panel.title.textContent = src.querySelector('h3').textContent;
    panel.desc.textContent = src.querySelector('p').textContent;
    petals.forEach(function (p, idx) {
      p.classList.toggle('is-active', idx === i);
      p.setAttribute('aria-pressed', idx === i ? 'true' : 'false');
      p.setAttribute('tabindex', idx === i ? '0' : '-1');
    });
    chips.forEach(function (c, idx) {
      var on = idx === i;
      c.setAttribute('aria-checked', on ? 'true' : 'false');
      c.setAttribute('tabindex', on ? '0' : '-1');
    });
    if (moveFocus && chips[i]) chips[i].focus();
  }

  function onPetalActivate(i) {
    setActive(i, false);
  }

  petals.forEach(function (p, i) {
    p.addEventListener('click', function () { onPetalActivate(i); });
    p.addEventListener('keydown', function (ev) {
      var next = i;
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        onPetalActivate(i);
        return;
      }
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
        ev.preventDefault();
        next = (i + 1) % petals.length;
      } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        next = (i + petals.length - 1) % petals.length;
      } else if (ev.key === 'Home') {
        ev.preventDefault();
        next = 0;
      } else if (ev.key === 'End') {
        ev.preventDefault();
        next = petals.length - 1;
      } else {
        return;
      }
      petals.forEach(function (p, idx) {
        p.setAttribute('tabindex', idx === next ? '0' : '-1');
      });
      petals[next].focus();
    });
  });

  var wheelScene = document.getElementById('wheelScene');
  var wheelTilt = document.getElementById('wheelTilt');
  var motionOff = reduceMotion || document.documentElement.classList.contains('a11y-motion');

  if (wheelScene && wheelTilt && !motionOff) {
    var targetX = 0;
    var targetY = 0;
    var currentX = 0;
    var currentY = 0;

    function animateTilt() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      wheelTilt.style.transform =
        'rotateX(' + (8 + currentY) + 'deg) rotateY(' + (-4 + currentX) + 'deg)';
      requestAnimationFrame(animateTilt);
    }

    wheelScene.addEventListener('mousemove', function (e) {
      var rect = wheelScene.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 10;
      targetY = -y * 8;
    });

    wheelScene.addEventListener('mouseleave', function () {
      targetX = 0;
      targetY = 0;
    });

    animateTilt();
  }

  chips.forEach(function (btn, i) {
    btn.setAttribute('tabindex', i === 0 ? '0' : '-1');
    btn.setAttribute('aria-checked', 'false');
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
