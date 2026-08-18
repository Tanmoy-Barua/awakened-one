(function () {
  var STORAGE_KEY = 'awakened-lang';
  var RTL = { ar: 1, fa: 1, ur: 1, he: 1, iw: 1, ps: 1, sd: 1, yi: 1, ug: 1, ckb: 1 };

  var LANGUAGES = [
    { code: 'en', native: 'English', name: 'English' },
    { code: 'af', native: 'Afrikaans', name: 'Afrikaans' },
    { code: 'sq', native: 'Shqip', name: 'Albanian' },
    { code: 'am', native: 'አማርኛ', name: 'Amharic' },
    { code: 'ar', native: 'العربية', name: 'Arabic' },
    { code: 'hy', native: 'Հայերեն', name: 'Armenian' },
    { code: 'az', native: 'Azərbaycan', name: 'Azerbaijani' },
    { code: 'eu', native: 'Euskara', name: 'Basque' },
    { code: 'be', native: 'Беларуская', name: 'Belarusian' },
    { code: 'bn', native: 'বাংলা', name: 'Bengali' },
    { code: 'bs', native: 'Bosanski', name: 'Bosnian' },
    { code: 'bg', native: 'Български', name: 'Bulgarian' },
    { code: 'my', native: 'မြန်မာ', name: 'Burmese' },
    { code: 'ca', native: 'Català', name: 'Catalan' },
    { code: 'ceb', native: 'Cebuano', name: 'Cebuano' },
    { code: 'zh-CN', native: '简体中文', name: 'Chinese (Simplified)' },
    { code: 'zh-TW', native: '繁體中文', name: 'Chinese (Traditional)' },
    { code: 'hr', native: 'Hrvatski', name: 'Croatian' },
    { code: 'cs', native: 'Čeština', name: 'Czech' },
    { code: 'da', native: 'Dansk', name: 'Danish' },
    { code: 'nl', native: 'Nederlands', name: 'Dutch' },
    { code: 'eo', native: 'Esperanto', name: 'Esperanto' },
    { code: 'et', native: 'Eesti', name: 'Estonian' },
    { code: 'fi', native: 'Suomi', name: 'Finnish' },
    { code: 'fr', native: 'Français', name: 'French' },
    { code: 'gl', native: 'Galego', name: 'Galician' },
    { code: 'ka', native: 'ქართული', name: 'Georgian' },
    { code: 'de', native: 'Deutsch', name: 'German' },
    { code: 'el', native: 'Ελληνικά', name: 'Greek' },
    { code: 'gu', native: 'ગુજરાતી', name: 'Gujarati' },
    { code: 'ht', native: 'Kreyòl ayisyen', name: 'Haitian Creole' },
    { code: 'ha', native: 'Hausa', name: 'Hausa' },
    { code: 'haw', native: 'ʻŌlelo Hawaiʻi', name: 'Hawaiian' },
    { code: 'iw', native: 'עברית', name: 'Hebrew' },
    { code: 'hi', native: 'हिन्दी', name: 'Hindi' },
    { code: 'hmn', native: 'Hmoob', name: 'Hmong' },
    { code: 'hu', native: 'Magyar', name: 'Hungarian' },
    { code: 'is', native: 'Íslenska', name: 'Icelandic' },
    { code: 'ig', native: 'Igbo', name: 'Igbo' },
    { code: 'id', native: 'Bahasa Indonesia', name: 'Indonesian' },
    { code: 'ga', native: 'Gaeilge', name: 'Irish' },
    { code: 'it', native: 'Italiano', name: 'Italian' },
    { code: 'ja', native: '日本語', name: 'Japanese' },
    { code: 'jv', native: 'Basa Jawa', name: 'Javanese' },
    { code: 'kn', native: 'ಕನ್ನಡ', name: 'Kannada' },
    { code: 'kk', native: 'Қазақ', name: 'Kazakh' },
    { code: 'km', native: 'ខ្មែរ', name: 'Khmer' },
    { code: 'rw', native: 'Kinyarwanda', name: 'Kinyarwanda' },
    { code: 'ko', native: '한국어', name: 'Korean' },
    { code: 'ku', native: 'Kurdî', name: 'Kurdish' },
    { code: 'ky', native: 'Кыргызча', name: 'Kyrgyz' },
    { code: 'lo', native: 'ລາວ', name: 'Lao' },
    { code: 'lv', native: 'Latviešu', name: 'Latvian' },
    { code: 'lt', native: 'Lietuvių', name: 'Lithuanian' },
    { code: 'lb', native: 'Lëtzebuergesch', name: 'Luxembourgish' },
    { code: 'mk', native: 'Македонски', name: 'Macedonian' },
    { code: 'mg', native: 'Malagasy', name: 'Malagasy' },
    { code: 'ms', native: 'Bahasa Melayu', name: 'Malay' },
    { code: 'ml', native: 'മലയാളം', name: 'Malayalam' },
    { code: 'mt', native: 'Malti', name: 'Maltese' },
    { code: 'mi', native: 'Māori', name: 'Maori' },
    { code: 'mr', native: 'मराठी', name: 'Marathi' },
    { code: 'mn', native: 'Монгол', name: 'Mongolian' },
    { code: 'ne', native: 'नेपाली', name: 'Nepali' },
    { code: 'no', native: 'Norsk', name: 'Norwegian' },
    { code: 'ny', native: 'Chichewa', name: 'Nyanja' },
    { code: 'or', native: 'ଓଡ଼ିଆ', name: 'Odia' },
    { code: 'ps', native: 'پښتو', name: 'Pashto' },
    { code: 'fa', native: 'فارسی', name: 'Persian' },
    { code: 'pl', native: 'Polski', name: 'Polish' },
    { code: 'pt', native: 'Português', name: 'Portuguese' },
    { code: 'pa', native: 'ਪੰਜਾਬੀ', name: 'Punjabi' },
    { code: 'ro', native: 'Română', name: 'Romanian' },
    { code: 'ru', native: 'Русский', name: 'Russian' },
    { code: 'sm', native: 'Gagana Samoa', name: 'Samoan' },
    { code: 'gd', native: 'Gàidhlig', name: 'Scots Gaelic' },
    { code: 'sr', native: 'Српски', name: 'Serbian' },
    { code: 'st', native: 'Sesotho', name: 'Sesotho' },
    { code: 'sn', native: 'ChiShona', name: 'Shona' },
    { code: 'sd', native: 'سنڌي', name: 'Sindhi' },
    { code: 'si', native: 'සිංහල', name: 'Sinhala' },
    { code: 'sk', native: 'Slovenčina', name: 'Slovak' },
    { code: 'sl', native: 'Slovenščina', name: 'Slovenian' },
    { code: 'so', native: 'Soomaali', name: 'Somali' },
    { code: 'es', native: 'Español', name: 'Spanish' },
    { code: 'su', native: 'Basa Sunda', name: 'Sundanese' },
    { code: 'sw', native: 'Kiswahili', name: 'Swahili' },
    { code: 'sv', native: 'Svenska', name: 'Swedish' },
    { code: 'tg', native: 'Тоҷикӣ', name: 'Tajik' },
    { code: 'ta', native: 'தமிழ்', name: 'Tamil' },
    { code: 'tt', native: 'Татар', name: 'Tatar' },
    { code: 'te', native: 'తెలుగు', name: 'Telugu' },
    { code: 'th', native: 'ไทย', name: 'Thai' },
    { code: 'tr', native: 'Türkçe', name: 'Turkish' },
    { code: 'tk', native: 'Türkmen', name: 'Turkmen' },
    { code: 'uk', native: 'Українська', name: 'Ukrainian' },
    { code: 'ur', native: 'اردو', name: 'Urdu' },
    { code: 'ug', native: 'ئۇيغۇرچە', name: 'Uyghur' },
    { code: 'uz', native: 'Oʻzbekcha', name: 'Uzbek' },
    { code: 'vi', native: 'Tiếng Việt', name: 'Vietnamese' },
    { code: 'cy', native: 'Cymraeg', name: 'Welsh' },
    { code: 'xh', native: 'isiXhosa', name: 'Xhosa' },
    { code: 'yi', native: 'ייִדיש', name: 'Yiddish' },
    { code: 'yo', native: 'Yorùbá', name: 'Yoruba' },
    { code: 'zu', native: 'isiZulu', name: 'Zulu' }
  ];

  var byCode = {};
  LANGUAGES.forEach(function (l) { byCode[l.code] = l; });

  function normalize(code) {
    if (!code) return 'en';
    if (byCode[code]) return code;
    var lower = code.toLowerCase();
    if (lower === 'zh' || lower.indexOf('zh-hans') === 0) return 'zh-CN';
    if (lower.indexOf('zh-hant') === 0 || lower === 'zh-hk' || lower === 'zh-tw') return 'zh-TW';
    if (lower === 'he') return 'iw';
    if (lower.indexOf('pt') === 0) return 'pt';
    var short = code.split('-')[0];
    if (short === 'zh') return 'zh-CN';
    return byCode[short] ? short : 'en';
  }

  function currentLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return normalize(saved);
    } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return normalize(nav);
  }

  function setCookie(name, value, domain) {
    var str = name + '=' + value + ';path=/;max-age=31536000;SameSite=Lax';
    if (domain) str += ';domain=' + domain;
    document.cookie = str;
  }

  function expireCookie(name, domain) {
    var str = name + '=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT';
    if (domain) str += ';domain=' + domain;
    document.cookie = str;
  }

  function writeGoogtrans(pair) {
    var host = location.hostname;
    expireCookie('googtrans');
    expireCookie('googtrans', host);
    if (host) expireCookie('googtrans', '.' + host.replace(/^www\./, ''));
    if (pair) {
      setCookie('googtrans', pair);
      if (host && host !== 'localhost' && host !== '127.0.0.1') {
        setCookie('googtrans', pair, host);
      }
    }
  }

  function applyDocumentLang(code) {
    var html = document.documentElement;
    var lang = code === 'iw' ? 'he' : code;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', RTL[code] ? 'rtl' : 'ltr');
  }

  function comboSelect() {
    return document.querySelector('.goog-te-combo');
  }

  function fireCombo(code) {
    var combo = comboSelect();
    if (!combo) return false;
    combo.value = code === 'en' ? 'en' : code;
    combo.dispatchEvent(new Event('change'));
    return true;
  }

  var googleReady = false;
  var pendingCode = null;

  window.googleTranslateElementInit = function () {
    if (!window.google || !google.translate) return;
    new google.translate.TranslateElement({
      pageLanguage: 'en',
      autoDisplay: false
    }, 'google_translate_element');
    googleReady = true;
    var code = pendingCode || currentLang();
    if (code && code !== 'en') {
      setTimeout(function () { fireCombo(code); }, 80);
    }
  };

  function loadGoogle() {
    if (document.getElementById('google-translate-script')) return;
    var s = document.createElement('script');
    s.id = 'google-translate-script';
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    s.onerror = function () {
      var note = document.querySelector('.lang-offline');
      if (note) note.hidden = false;
    };
    document.head.appendChild(s);
  }

  function setLanguage(code, fromUser) {
    code = normalize(code);
    try { localStorage.setItem(STORAGE_KEY, code); } catch (e) {}
    applyDocumentLang(code);
    updateToggle(code);

    if (code === 'en') {
      writeGoogtrans(null);
      if (fromUser) location.reload();
      return;
    }

    writeGoogtrans('/en/' + code);
    pendingCode = code;
    if (googleReady && fireCombo(code)) return;
    loadGoogle();
    if (fromUser && !comboSelect()) {
      setTimeout(function () {
        if (!fireCombo(code)) location.reload();
      }, 1200);
    }
  }

  function updateToggle(code) {
    var label = document.querySelector('.lang-current');
    if (!label) return;
    var meta = byCode[code] || byCode.en;
    var short = 'EN';
    if (code === 'zh-CN') short = '中文';
    else if (code === 'zh-TW') short = '繁中';
    else if (code !== 'en') short = meta.native.length > 12 ? code.split('-')[0].toUpperCase() : meta.native;
    label.textContent = short;
    var btn = document.querySelector('.lang-toggle');
    if (btn) btn.setAttribute('aria-label', 'Language: ' + meta.name);
  }

  function closeMenu() {
    var wrap = document.getElementById('lang-switch');
    var btn = wrap && wrap.querySelector('.lang-toggle');
    var menu = wrap && wrap.querySelector('.lang-menu');
    if (!wrap || !btn || !menu) return;
    wrap.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
  }

  function openMenu() {
    var wrap = document.getElementById('lang-switch');
    var btn = wrap && wrap.querySelector('.lang-toggle');
    var menu = wrap && wrap.querySelector('.lang-menu');
    var search = wrap && wrap.querySelector('.lang-search');
    if (!wrap || !btn || !menu) return;
    wrap.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    menu.hidden = false;
    if (search) {
      search.value = '';
      filterList('');
      setTimeout(function () { search.focus(); }, 0);
    }
  }

  function filterList(q) {
    q = (q || '').trim().toLowerCase();
    document.querySelectorAll('.lang-list li').forEach(function (li) {
      var hay = (li.getAttribute('data-hay') || '');
      li.hidden = q && hay.indexOf(q) === -1;
    });
  }

  function buildPicker() {
    var mount = document.getElementById('lang-switch');
    if (!mount) return;
    var code = currentLang();
    var meta = byCode[code] || byCode.en;

    mount.innerHTML =
      '<button type="button" class="lang-toggle" aria-expanded="false" aria-haspopup="listbox" aria-controls="lang-menu">' +
        '<span class="lang-icon" aria-hidden="true">文A</span>' +
        '<span class="lang-current">' + (code === 'en' ? 'EN' : meta.native) + '</span>' +
      '</button>' +
      '<div class="lang-menu" id="lang-menu" hidden>' +
        '<label class="lang-search-label" for="lang-search">Language</label>' +
        '<input id="lang-search" class="lang-search" type="search" placeholder="Search language" autocomplete="off">' +
        '<ul class="lang-list" role="listbox"></ul>' +
        '<p class="lang-offline" hidden>Translation needs an internet connection.</p>' +
      '</div>';

    var list = mount.querySelector('.lang-list');
    var rest = LANGUAGES.slice(1).sort(function (a, b) {
      return a.native.localeCompare(b.native, 'en');
    });
    var ordered = [LANGUAGES[0]].concat(rest);
    ordered.forEach(function (l) {
      var li = document.createElement('li');
      li.setAttribute('role', 'option');
      li.setAttribute('data-code', l.code);
      li.setAttribute('data-hay', (l.native + ' ' + l.name + ' ' + l.code).toLowerCase());
      if (l.code === code) li.setAttribute('aria-selected', 'true');
      li.innerHTML = '<button type="button"><span class="lang-native">' + l.native + '</span><span class="lang-name">' + l.name + '</span></button>';
      list.appendChild(li);
    });

    var btn = mount.querySelector('.lang-toggle');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (mount.classList.contains('is-open')) closeMenu();
      else openMenu();
    });

    mount.querySelector('.lang-search').addEventListener('input', function (e) {
      filterList(e.target.value);
    });

    list.addEventListener('click', function (e) {
      var li = e.target.closest('li');
      if (!li) return;
      var next = li.getAttribute('data-code');
      closeMenu();
      setLanguage(next, true);
    });
    list.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      var items = Array.prototype.filter.call(list.querySelectorAll('button'), function (b) {
        return !b.closest('li').hidden;
      });
      var i = items.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      var next = e.key === 'ArrowDown' ? (i + 1) % items.length : (i + items.length - 1) % items.length;
      items[next].focus();
    });

    document.addEventListener('click', function (e) {
      if (!mount.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    updateToggle(code);
  }

  applyDocumentLang(currentLang());
  buildPicker();

  if (!document.getElementById('google_translate_element')) {
    var slot = document.createElement('div');
    slot.id = 'google_translate_element';
    slot.className = 'gt-widget';
    slot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(slot);
  }

  var start = currentLang();
  if (start !== 'en') {
    writeGoogtrans('/en/' + start);
    loadGoogle();
  }
})();
