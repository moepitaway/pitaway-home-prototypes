/* Pita Way accessibility helpers (see accessibility.html).
   1. Every looping autoplay video gets a visible Pause / Play button (WCAG 2.2.2 Pause, Stop, Hide).
   2. If the device asks for reduced motion, those videos start paused. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = '.a11y-vbtn{position:absolute;right:14px;bottom:14px;z-index:6;width:44px;height:44px;border-radius:50%;border:2px solid rgba(255,255,255,.85);' +
    'background:rgba(20,20,20,.6);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;line-height:0}' +
    '.a11y-vbtn:hover{background:rgba(20,20,20,.85)}.a11y-vbtn:focus-visible{outline:3px solid #fff;outline-offset:3px;box-shadow:0 0 0 6px #161616}' +
    '.a11y-vbtn svg{width:16px;height:16px;fill:currentColor}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="1" width="4" height="14" rx="1"/><rect x="10" y="1" width="4" height="14" rx="1"/></svg>';
  var PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13a.5.5 0 0 0 .77.42l10.2-6.5a.5.5 0 0 0 0-.84L3.77 1.08A.5.5 0 0 0 3 1.5z"/></svg>';
  [].forEach.call(document.querySelectorAll('video[autoplay][loop]'), function (v) {
    var box = v.parentElement; if (!box || box.querySelector('.a11y-vbtn')) return;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'a11y-vbtn';
    function sync() { var paused = v.paused; b.innerHTML = paused ? PLAY : PAUSE; b.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video'); }
    b.addEventListener('click', function () { if (v.paused) { v.play && v.play().catch(function () {}); } else { v.pause(); } });
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    if (reduce) { v.removeAttribute('autoplay'); try { v.pause(); } catch (e) {} }
    box.appendChild(b); sync();
  });
})();
