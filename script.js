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

// ---------- Footerdagi yilni avtomatik ravishda joriy yilga yangilaydi ----------
document.addEventListener('DOMContentLoaded', function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
