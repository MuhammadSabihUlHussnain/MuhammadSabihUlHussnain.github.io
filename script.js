/* Copy-email buttons. The page works without this script (the address is plain text). */
(function () {
  var groups = document.querySelectorAll('[data-copy-group]');
  Array.prototype.forEach.call(groups, function (g) {
    var btn = g.querySelector('[data-copy-btn]');
    var txt = g.querySelector('[data-copy-text]');
    var live = g.querySelector('[data-copy-live]');
    if (!btn || !txt) return;
    var label = btn.textContent, timer;
    btn.hidden = false;

    function select() {
      var r = document.createRange();
      r.selectNodeContents(txt);
      var s = window.getSelection();
      s.removeAllRanges();
      s.addRange(r);
    }
    function show(btnText, msg) {
      btn.textContent = btnText;
      if (live) live.textContent = msg;
      clearTimeout(timer);
      timer = setTimeout(function () { btn.textContent = label; if (live) live.textContent = ''; }, 3000);
    }
    function ok() { show('Copied', 'Email address copied.'); }
    function fallback() {
      select();
      var done = false;
      try { done = document.execCommand('copy'); } catch (e) {}
      if (done) ok(); else show('Selected', 'Address selected. Use your copy command.');
    }

    btn.addEventListener('click', function () {
      var text = txt.textContent.trim();
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { select(); ok(); }, fallback);
      } else {
        fallback();
      }
    });
  });
})();
