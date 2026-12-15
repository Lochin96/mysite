// ---------- Mavzu (yorug' / qorong'i) ----------
// Bu qism sahifa chizilishidan oldin ishlaydi, shuning uchun mavzu "miltillamaydi".
(function () {
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function getSaved() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }
  function save(theme) {
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }
  function systemTheme() {
    return media && media.matches ? 'dark' : 'light';
  }
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    // Telefon brauzeri paneli rangi hero foniga mos bo'ladi (rang style.css dagi --hero-bg dan olinadi)
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      var bg = getComputedStyle(root).getPropertyValue('--hero-bg').trim();
      if (bg) meta.setAttribute('content', bg);
    }
    var btn = document.querySelector('.theme-toggle');
    if (btn) {
      var label = theme === 'dark' ? "Yorug' mavzuga o'tish" : "Qorong'i mavzuga o'tish";
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
  }

  apply(getSaved() || systemTheme());

  // Foydalanuvchi o'zi tanlamagan bo'lsa, tizim sozlamasi o'zgarishiga ergashadi
  if (media && media.addEventListener) {
    media.addEventListener('change', function () {
      if (!getSaved()) apply(systemTheme());
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    apply(root.getAttribute('data-theme'));
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      save(next);
    });
  });
})();

// ---------- Telefondagi menyu (hamburger) ----------
// "js" belgisi: JS ishlamasa, menyu yashirilmaydi (CSS shunga qaraydi)
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', function () {
  var nav = document.querySelector('.topnav');
  var btn = document.querySelector('.menu-toggle');
  if (!nav || !btn) return;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var label = open ? 'Menyuni yopish' : 'Menyuni ochish';
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }

  btn.addEventListener('click', function () {
    setOpen(!nav.classList.contains('is-open'));
  });
  // Havola bosilganda menyu yopiladi va sahifa bo'limga silliq o'tadi
  nav.querySelectorAll('.menu a').forEach(function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });
  // Esc tugmasi yoki menyudan tashqariga bosish ham yopadi
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); btn.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target)) setOpen(false);
  });
});

// ---------- Bo'limlar scroll'da yumshoq paydo bo'ladi ----------
document.addEventListener('DOMContentLoaded', function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) return; // bu holda bo'limlar oddiy ko'rinadi

  function show(el) { el.classList.add('is-visible'); }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px' });

  document.querySelectorAll('section > .wrap').forEach(function (el) {
    el.classList.add('reveal');
    io.observe(el);
  });

  // Menyu havolasi bosilganda maqsad bo'lim darhol joyiga qo'yiladi,
  // aks holda 16px siljish tufayli sahifa sarlavhadan biroz o'tib ketadi
  function showNow(id) {
    var target = id && document.getElementById(id);
    var el = target && target.closest('.reveal');
    if (!el || el.classList.contains('is-visible')) return;
    el.style.transition = 'none';
    show(el);
    void el.offsetHeight;
    el.style.transition = '';
    io.unobserve(el);
  }
  showNow(decodeURIComponent(location.hash.slice(1)));
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () { showNow(a.getAttribute('href').slice(1)); });
  });
});

// ---------- Footerdagi yilni avtomatik ravishda joriy yilga yangilaydi ----------
document.addEventListener('DOMContentLoaded', function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
