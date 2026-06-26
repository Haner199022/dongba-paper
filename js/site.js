/* Dongba Paper site — shared behaviour: scroll-reveal, back-to-top, mobile nav */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {

  /* ---- scroll reveal ---- */
  var targets = document.querySelectorAll(
    '.section .lead, .section > .wrap > .split, .section > .wrap > .compare, ' +
    '.section > .wrap > .timeline, .section > .wrap > .glyph-grid, .section > .wrap > .card-grid, ' +
    '.section > .wrap > .badges, .section > .wrap > .stats, .section > .wrap > .figure, ' +
    '.section > .wrap > h2, .section > .wrap > p, .gallery-item, .pullquote blockquote'
  );
  targets.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = (Math.min(i % 4, 3) * 70) + 'ms';
  });

  function revealAll() { targets.forEach(function (el) { el.classList.add('in'); }); }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    targets.forEach(function (el) { io.observe(el); });
    /* failsafe so headless renders & no-scroll users still see everything */
    setTimeout(revealAll, 1800);
  } else {
    revealAll();
  }

  /* ---- back to top ---- */
  var btn = document.createElement('button');
  btn.id = 'toTop'; btn.setAttribute('aria-label', 'Back to top'); btn.innerHTML = '↑';
  document.body.appendChild(btn);
  btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  window.addEventListener('scroll', function () {
    btn.classList.toggle('show', window.scrollY > 400);
  });

  /* ---- mobile nav: close on link tap ---- */
  var nav = document.getElementById('nav');
  if (nav) {
    nav.querySelectorAll('.links a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }
});
