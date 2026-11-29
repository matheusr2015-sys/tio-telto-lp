/* Tio Telto Barbearia — app.js (vanilla, sem dependências)
   Única função: revelar seções suavemente ao rolar.
   Só esconde o que está ABAIXO da dobra, então nada visível pisca no carregamento.
   Sem JS ou com prefers-reduced-motion, tudo aparece normalmente. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els = document.querySelectorAll('[data-reveal]');
  var vh = window.innerHeight || document.documentElement.clientHeight;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.remove('is-pending'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  Array.prototype.forEach.call(els, function (el) {
    if (el.getBoundingClientRect().top > vh) { el.classList.add('is-pending'); io.observe(el); }
  });
})();
