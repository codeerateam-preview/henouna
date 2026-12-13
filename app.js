/* هنونة — page behaviour.
   Plain ES5-ish JS, no dependencies. Everything reads from content.js so the
   page can be re-worded without touching markup. */

(function () {
  'use strict';

  var DATA = window.HENOUNA;
  var H = window.Hours;
  var root = document.documentElement;

  var state = { lang: 'ar' };

  /* ---------- helpers ---------- */
  function $(sel, scope) { return (scope || document).querySelector(sel); }
  function $$(sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); }

  function pick(value) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[state.lang] != null ? value[state.lang] : (value.ar || '');
  }

  function byPath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] != null ? acc[key] : null;
    }, obj);
  }

  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  function fmtNum(n) {
    var s = String(n);
    if (state.lang !== 'ar') return Number(s).toLocaleString('en-US');
    s = Number(s).toLocaleString('en-US').replace(/,/g, '٬');
    return s.replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }

  function fmtTime(hhmm) {
    var parts = hhmm.split(':');
    var h = parseInt(parts[0], 10);
    var m = parts[1];
    if (state.lang === 'ar') {
      var suffix = h < 12 ? 'ص' : 'م';
      var h12 = h % 12 === 0 ? 12 : h % 12;
      return fmtNum(h12) + (m === '00' ? '' : ':' + fmtNum(m)) + ' ' + suffix;
    }
    var hh = h % 12 === 0 ? 12 : h % 12;
    return hh + (m === '00' ? '' : ':' + m) + (h < 12 ? ' am' : ' pm');
  }

  function t(key) {
    var dict = DATA.i18n[state.lang] || DATA.i18n.ar;
    return dict[key] != null ? dict[key] : key;
  }

  /* ---------- language ---------- */
  function applyStaticText() {
    var dict = DATA.i18n[state.lang] || DATA.i18n.ar;
    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var value = dict[key] != null ? dict[key] : byPath(DATA, key);
      if (value == null) return;
      el.textContent = pick(value);
    });
  }

  function applyMeta() {
    var title = state.lang === 'ar'
      ? 'هنونة · مطبخ بلدي على أصوله'
      : 'Henouna · Country Kitchen';
    var desc = state.lang === 'ar'
      ? 'هنونة: مطبخ بلدي على أصوله. مشاوي على الفحم، طواجن الفرن الفلاحي، محشي ملفوف بالإيد، وعيش بيتخبز قدامك. شوف المنيو بالأسعار والعنوان والمواعيد.'
      : 'Henouna: real country cooking. Charcoal grill, village-oven tagines, hand-rolled mahshi and bread baked in front of you. Menu with prices, hours and address.';
    document.title = title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', desc);
  }

  function setLanguage(lang, opts) {
    state.lang = lang === 'en' ? 'en' : 'ar';
    root.setAttribute('data-lang', state.lang);
    root.setAttribute('lang', state.lang);
    root.setAttribute('dir', state.lang === 'en' ? 'ltr' : 'rtl');

    applyMeta();
    applyStaticText();

    var label = $('#lang-label');
    if (label) label.textContent = t('lang_toggle');
    var footerLang = $('#footer-lang');
    if (footerLang) footerLang.textContent = t('lang_toggle');
    var navBtn = $('#nav-toggle');
    if (navBtn) navBtn.setAttribute('aria-label', state.lang === 'ar' ? 'القايمة' : 'Menu');

    renderMenu();
    renderFeatured();
    renderWhy();
    renderStory();
    renderGallery();
    renderVisit();
    renderHours();

    try { localStorage.setItem('henouna-lang', state.lang); } catch (e) {}
    if (opts && opts.url !== false) {
      var url = new URL(window.location.href);
      if (state.lang === 'en') url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      history.replaceState(null, '', url.toString());
    }
  }

  /* ---------- menu ---------- */
  function menuItemHtml(item) {
    var badge = '';
    if (item.badge === 'new') badge = '<span class="badge badge-new">' + t('badge_new') + '</span>';
    if (item.badge === 'special') badge = '<span class="badge">' + t('badge_special') + '</span>';
    var note = item.note ? '<span class="item-note">' + pick(item.note) + '</span>' : '';
    return '<li>' +
      '<span class="item-main"><span class="item-name">' + pick(item) + badge + '</span>' + note + '</span>' +
      '<span class="item-leader" aria-hidden="true"></span>' +
      '<span class="item-price">' + fmtNum(item.price) + '</span>' +
      '</li>';
  }

  function renderMenu() {
    var cards = $('#menu-cards');
    var index = $('#menu-index-list');
    if (!cards || !index) return;

    cards.innerHTML = DATA.menu.sections.map(function (section) {
      var photo = section.photo
        ? '<div class="menu-photo"><img src="img/' + section.photo + '" alt="' + pick(section.title) + '" loading="lazy" width="84" height="100"></div>'
        : '<div class="menu-photo menu-emblem"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l3.6 9.5L37 9.9l-5.8 8.1L41 24l-9.8 2.6L37 38.1l-9.4-3.6L24 44l-3.6-9.5L11 38.1l5.8-6-9.8-8.1 9.8-6L11 9.9l9.4 3.6z" fill="currentColor"/></svg></div>';

      return '<article class="menu-card reveal" id="sec-' + section.id + '" aria-labelledby="sec-' + section.id + '-title">' +
        '<div class="menu-card-head">' + photo +
          '<div class="menu-card-title">' +
            '<h3 id="sec-' + section.id + '-title">' + pick(section.title) + '</h3>' +
            '<span>' + (state.lang === 'ar' ? section.title.en : section.title.ar) + '</span>' +
          '</div>' +
        '</div>' +
        '<ul class="menu-items">' + section.items.map(menuItemHtml).join('') + '</ul>' +
        '</article>';
    }).join('');

    index.innerHTML = DATA.menu.sections.map(function (section) {
      return '<li><button type="button" data-target="sec-' + section.id + '">' + pick(section.title) + '</button></li>';
    }).join('');

    var updated = $('#menu-updated');
    if (updated) {
      updated.textContent = DATA.menu.updated;
      updated.setAttribute('datetime', DATA.menu.updated);
    }

    observeReveals();
    watchMenuSpy();
  }

  function wireIndex() {
    var index = $('#menu-index-list');
    if (!index) return;
    index.addEventListener('click', function (event) {
      var btn = event.target.closest('button[data-target]');
      if (!btn) return;
      var target = document.getElementById(btn.getAttribute('data-target'));
      if (target) {
        var offset = parseInt(getComputedStyle(root).getPropertyValue('--header-h'), 10) || 74;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset - 66;
        window.scrollTo({ top: top, behavior: prefersReduced() ? 'auto' : 'smooth' });
      }
      closeNav();
    });
  }

  var menuSpy = null;
  function watchMenuSpy() {
    var cards = $$('.menu-card');
    var buttons = $$('#menu-index-list button');
    if (!cards.length || !('IntersectionObserver' in window)) return;
    if (menuSpy) menuSpy.disconnect();

    menuSpy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        buttons.forEach(function (btn) {
          var on = btn.getAttribute('data-target') === id;
          btn.classList.toggle('is-active', on);
          if (on) btn.setAttribute('aria-current', 'true');
          else btn.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    cards.forEach(function (card) { menuSpy.observe(card); });
  }

  /* ---------- featured ---------- */
  function renderFeatured() {
    var ar = $('#featured-ar');
    var en = $('#featured-en');
    if (!ar || !en) return;

    function card(dish, lang) {
      return '<article class="dish-card reveal">' +
        '<div class="dish-photo"><img src="img/' + dish.photo + '" alt="' + dish.name[lang] + '" loading="lazy" width="440" height="466"></div>' +
        '<h3>' + dish.name[lang] + '</h3>' +
        '<p class="dish-desc">' + dish.desc[lang] + '</p>' +
        '<span class="dish-price">' + (lang === 'ar' ? fmtNum(dish.price) + ' ' + DATA.i18n.ar.currency : DATA.i18n.en.currency + ' ' + fmtNum(dish.price)) + '</span>' +
        '</article>';
    }

    ar.innerHTML = DATA.featured.map(function (d) { return card(d, 'ar'); }).join('');
    en.innerHTML = DATA.featured.map(function (d) { return card(d, 'en'); }).join('');
    observeReveals();
  }

  /* ---------- story ---------- */
  function renderStory() {
    var box = $('#story-paragraphs');
    if (!box) return;
    box.innerHTML = (DATA.i18n[state.lang].story || []).map(function (p) { return '<p>' + p + '</p>'; }).join('');
  }

  function renderWhy() {
    var list = $('#why-list');
    if (!list) return;
    list.innerHTML = (DATA.i18n[state.lang].why || []).map(function (item) {
      return '<li class="reveal"><h4>' + item.t + '</h4><p>' + item.d + '</p></li>';
    }).join('');
    observeReveals();
  }

  /* ---------- gallery ---------- */
  function renderGallery() {
    var grid = $('#gallery-grid');
    if (!grid) return;
    grid.innerHTML = DATA.gallery.map(function (item, i) {
      return '<button class="gallery-item reveal" type="button" data-index="' + i + '">' +
        '<img src="img/' + item.photo + '" alt="' + pick(item.caption) + '" loading="lazy" width="600" height="450">' +
        '<figcaption>' + pick(item.caption) + '</figcaption>' +
        '</button>';
    }).join('');
    observeReveals();
  }

  function wireLightbox() {
    var dialog = $('#lightbox');
    var img = $('#lightbox-img');
    var caption = $('#lightbox-caption');
    var close = $('#lightbox-close');
    if (!dialog || !img) return;

    $('#gallery-grid').addEventListener('click', function (event) {
      var btn = event.target.closest('.gallery-item');
      if (!btn) return;
      var item = DATA.gallery[+btn.getAttribute('data-index')];
      if (!item) return;
      img.src = 'img/' + item.photo;
      img.alt = pick(item.caption);
      caption.textContent = pick(item.caption);
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });

    function shut() {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }
    close.addEventListener('click', shut);
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) shut();
    });
  }

  /* ---------- visit + hours ---------- */
  function renderVisit() {
    var c = DATA.contact;
    var address = $('#visit-address');
    if (address) address.textContent = pick(c.address);

    var maps = $('#visit-maps');
    if (maps) maps.href = c.mapsUrl;

    var phone = $('#visit-phone');
    if (phone) {
      phone.href = 'tel:' + c.phoneIntl;
      phone.textContent = state.lang === 'ar' ? fmtNum(c.phone) : c.phoneIntl;
    }

    var wa = $('#visit-wa');
    if (wa) wa.href = 'https://wa.me/' + c.whatsapp;

    var mail = $('#visit-mail');
    if (mail) {
      mail.href = 'mailto:' + c.email;
      mail.textContent = c.email;
    }

    renderHours();
  }

  function renderHours() {
    var status = $('#hours-status');
    var list = $('#hours-list');
    if (!status || !list) return;

    var tz = DATA.hours.tz;
    var now = new Date();
    var result = H.statusAt(DATA.hours.schedule, now, tz);
    var today = H.zonedParts(now, tz).weekday;

    status.classList.toggle('is-open', !!result.open);
    status.classList.toggle('is-closed', !result.open);

    if (result.open) {
      status.textContent = t('open_now') + ' · ' + t('closes_at') + ' ' + fmtTime(result.closesAt);
    } else if (result.opensAt) {
      status.textContent = t('closed_now') + ' · ' + t('opens_at') + ' ' + fmtTime(result.opensAt);
    } else {
      status.textContent = t('closed_now');
    }

    list.innerHTML = DATA.hours.schedule.map(function (shift) {
      var isToday = shift.days.indexOf(today) !== -1;
      return '<li class="' + (isToday ? 'is-today' : '') + '">' +
        '<span>' + pick(shift.label) + '</span>' +
        '<time>' + fmtTime(shift.open) + ' – ' + fmtTime(shift.close) + '</time>' +
        '</li>';
    }).join('');
  }

  /* ---------- reveal, header, nav, parallax ---------- */
  function prefersReduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  var revealObserver = null;
  function observeReveals() {
    var items = $$('.reveal:not(.is-in)');
    if (!items.length) return;
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    }
    items.forEach(function (el) { revealObserver.observe(el); });
  }

  function wireHeader() {
    var header = $('#site-header');
    var nav = $('#primary-nav');
    var toggle = $('#nav-toggle');

    function onScroll() {
      if (header) header.classList.toggle('is-scrolled', window.pageYOffset > 24);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') closeNav();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });
    function closeNav() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
    window.closeNav = closeNav;
  }

  function closeNav() {
    if (window.closeNav) window.closeNav();
  }

  function watchSections() {
    var links = $$('.nav a');
    var map = {};
    links.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      if (id) map[id] = link;
    });
    var targets = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (!targets.length || !('IntersectionObserver' in window)) return;

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (l) { l.classList.remove('is-current'); });
        var link = map[entry.target.id];
        if (link) link.classList.add('is-current');
      });
    }, { rootMargin: '-50% 0px -45% 0px', threshold: 0 });

    targets.forEach(function (el) { spy.observe(el); });
  }

  function wireParallax() {
    var band = $('#visit-parallax');
    if (!band || prefersReduced()) return;
    var ticking = false;

    function frame() {
      ticking = false;
      var rect = band.parentElement.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
      var progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      var shift = Math.max(-40, Math.min(40, (progress - 0.5) * 90));
      band.style.setProperty('--parallax', shift.toFixed(1) + 'px');
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(frame);
    }, { passive: true });
    frame();
  }

  /* ---------- boot ---------- */
  function boot() {
    var stored = null;
    try { stored = localStorage.getItem('henouna-lang'); } catch (e) {}
    var param = new URLSearchParams(window.location.search).get('lang');
    var initial = param === 'en' ? 'en' : (param === 'ar' ? 'ar' : (stored === 'en' ? 'en' : 'ar'));

    setLanguage(initial, { url: false });
    wireHeader();
    wireIndex();
    wireLightbox();
    watchSections();
    wireParallax();
    observeReveals();

    var langBtn = $('#lang-toggle');
    if (langBtn) langBtn.addEventListener('click', function () {
      setLanguage(state.lang === 'ar' ? 'en' : 'ar');
    });
    var footerLang = $('#footer-lang');
    if (footerLang) footerLang.addEventListener('click', function () {
      setLanguage(state.lang === 'ar' ? 'en' : 'ar');
    });

    setInterval(renderHours, 60000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
