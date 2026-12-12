// The index.html page's script (kept in its own file: the page only runs the site's own files).
  // Put the right download first. Nothing is sent anywhere.
  (function () {
    var ua = navigator.userAgent || '', mac = /Macintosh|Mac OS X/.test(ua), win = /Windows/.test(ua);
    var dl = document.getElementById('dl'), w = document.getElementById('dl-win');
    if (mac) { dl.appendChild(w); w.classList.add('alt'); }
    if (win) { document.getElementById('dl-mac').classList.add('alt'); }
    // On a phone, its own download comes first.
    var android = /Android/.test(ua), ios = /iPhone|iPad|iPod/.test(ua) || (mac && navigator.maxTouchPoints > 1);
    if (android || ios) { var p = document.getElementById('dlPhones'); dl.parentNode.insertBefore(p, dl);
      document.getElementById(android ? 'dl-android' : 'dl-iphone').classList.remove('alt'); }
  })();
  // After a download starts: the steps to open it for that computer (the download itself isn't held up).
  (function () {
    var next = document.getElementById('next');
    function show(kind) {
      document.getElementById('nextWin').hidden = kind !== 'win';
      document.getElementById('nextMac').hidden = kind !== 'mac';
      document.getElementById('nextAndroid').hidden = kind !== 'android';
      next.hidden = false; document.getElementById('nextOk').focus();
    }
    function hide() { next.hidden = true; }
    document.getElementById('dl-win').addEventListener('click', function () { show('win'); });
    document.getElementById('dl-mac').addEventListener('click', function () { show('mac'); });
    document.getElementById('dl-intel').addEventListener('click', function () { show('mac'); });
    document.getElementById('dl-apk').addEventListener('click', function () { show('android'); });
    document.getElementById('nextOk').addEventListener('click', hide);
    document.getElementById('nextClose').addEventListener('click', hide);
    next.addEventListener('click', function (e) { if (e.target === next) hide(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  })();

