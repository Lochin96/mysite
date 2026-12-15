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

// ---------- Footerdagi yilni avtomatik ravishda joriy yilga yangilaydi ----------
document.addEventListener('DOMContentLoaded', function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
