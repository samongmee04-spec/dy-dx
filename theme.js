/* dy/dx shared theme switch: remembers black / cream per browser */
(function () {
  var KEY = 'dydx.theme';
  function apply(mode) { document.body.classList.toggle('cream', mode === 'cream'); }
  try { apply(localStorage.getItem(KEY)); } catch (e) {}
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-dx-theme]');
    if (!b) return;
    var toCream = !document.body.classList.contains('cream');
    apply(toCream ? 'cream' : 'dark');
    try { localStorage.setItem(KEY, toCream ? 'cream' : 'dark'); } catch (err) {}
  });
})();
