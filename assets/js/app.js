(function () {
  var btn = document.getElementById('menu-btn');
  var drawer = document.getElementById('drawer');
  if (!btn || !drawer) return;

  function open() {
    drawer.hidden = false;
    document.body.classList.add('menu-open');
    document.body.style.overflow = 'hidden';
    btn.setAttribute('aria-expanded', 'true');
    var c = drawer.querySelector('.drawer-close');
    if (c) c.focus();
  }
  function close() {
    drawer.hidden = true;
    document.body.classList.remove('menu-open');
    document.body.style.overflow = '';
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  }

  btn.addEventListener('click', function () {
    if (document.body.classList.contains('menu-open')) close(); else open();
  });
  drawer.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) close();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 880 && document.body.classList.contains('menu-open')) close();
  });
})();

/* 回到顶部：可编辑配置区 */
var FAB = {
  showAfter: 200,      // 向下滚动多少像素后出现，想常显就改成 0
  alwaysShow: false,   // 改成 true：一直显示，不随滚动隐藏
  smooth: true         // 改成 false：点击直接跳回，不做平滑动画
};

(function () {
  var btn = document.getElementById('to-top');
  if (!btn) return;
  var ticking = false;

  function docTop() { return window.scrollY || document.documentElement.scrollTop || 0; }
  function docHeight() {
    return Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
  }

  function toggle() {
    var y = docTop();
    var atBottom = y + window.innerHeight >= docHeight() - 40;
    var show = FAB.alwaysShow || y > FAB.showAfter || atBottom;
    btn.classList.toggle('show', show);
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(toggle); }
  }, { passive: true });
  window.addEventListener('resize', toggle, { passive: true });

  btn.addEventListener('click', function () {
    if (FAB.smooth) window.scrollTo({ top: 0, behavior: 'smooth' });
    else window.scrollTo(0, 0);
  });

  toggle();
})();
