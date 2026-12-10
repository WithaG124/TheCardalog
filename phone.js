// thecardalog.com/phone: shows the steps for the device that opened it (nothing is sent anywhere).
(function () {
  var ua = navigator.userAgent || '';
  var android = /Android/.test(ua), ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var show = function (id, on) { var el = document.getElementById(id); if (el) el.hidden = !on; };
  if (android) { show('onComputer', false); show('iphone', false); }
  else if (ios) { show('onComputer', false); show('android', false); }
})();
