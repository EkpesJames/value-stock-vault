/* ValueStockVault — Home page: department tiles */
(function () {
  'use strict';
  const { $, esc } = window.VSV;
  const icon = c => `<svg viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" rx="12" fill="${c.c}" opacity=".18"/><path d="M10 17h20v17H10z" fill="${c.c}"/><path d="M10 17l5-5h20l-5 5z" fill="${c.c}" opacity=".6"/><path d="M30 17l5-5v17l-5 5z" fill="${c.c}" opacity=".8"/></svg>`;
  $('#cats').innerHTML = window.VSV_CATS.map(c =>
    `<a class="cat" href="catalogue.html#${c.id}">${icon(c)}<strong>${esc(c.name)}</strong><small>${esc(c.d)}</small></a>`
  ).join('');
})();
