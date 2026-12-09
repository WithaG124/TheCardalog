// The setups.html page's script (kept in its own file: the page only runs the site's own files).
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var NAMES = { looks: 'looks', css: 'your own styling', cards: 'card types', search_sites: 'sales search sites', instructions: 'AI instructions', ai_jobs: 'AI jobs', plugins: 'plugins' };
  fetch('setups/index.json').then(function (r) { return r.json(); }).then(function (L) {
    document.getElementById('list').innerHTML = L.map(function (s) {
      return '<div class="card"><h3>' + esc(s.name) + '</h3><div>' + esc(s.about) + '</div><div class="parts">Has: ' + s.parts.map(function (p) { return esc(NAMES[p] || p); }).join(', ')
        + '</div><a class="btn" href="setups/' + encodeURIComponent(s.file) + '" download>Download</a></div>';
    }).join('') || '<div class="card">No setups yet.</div>';
  }).catch(function () { document.getElementById('list').innerHTML = '<div class="card">Couldn\'t load the list.</div>'; });
