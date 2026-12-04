/* ValueStockVault — Catalogue page: search, filter, sort, add to quote */
(function () {
  'use strict';
  const { $, esc, getQuote, setQuote } = window.VSV;
  const CATS = window.VSV_CATS, PRODUCTS = window.VSV_PRODUCTS;
  const catOf = id => CATS.find(c => c.id === id) || { name: id, c: '#888' };

  // Open on a department if the link was catalogue.html#beauty etc.
  const fromHash = location.hash.slice(1);
  let activeCat = CATS.some(c => c.id === fromHash) ? fromHash : 'all';
  const chips = [{ id: 'all', name: 'All departments' }, ...CATS];

  const boxArt = c => `<svg viewBox="0 0 120 100" aria-hidden="true"><ellipse cx="60" cy="94" rx="46" ry="5" fill="#000" opacity=".12"/><path d="M14 32h70v58H14z" fill="${c}"/><path d="M14 32l18-16h70L84 32z" fill="${c}" opacity=".6"/><path d="M84 32l18-16v58L84 90z" fill="${c}" opacity=".75"/><rect x="40" y="32" width="18" height="58" fill="#fff" opacity=".35"/><rect x="22" y="70" width="22" height="12" rx="2" fill="#fff" opacity=".85"/></svg>`;

  function drawChips() {
    $('#chips').innerHTML = chips.map(c =>
      `<button class="chip" data-chip="${c.id}" aria-pressed="${c.id === activeCat}">${esc(c.name)}</button>`).join('');
  }

  function drawGrid() {
    const q = $('#q').value.trim().toLowerCase();
    const sort = $('#sort').value;
    const list = PRODUCTS.filter(p =>
      (activeCat === 'all' || p.cat === activeCat) &&
      (!q || (p.name + ' ' + p.ean + ' ' + catOf(p.cat).name).toLowerCase().includes(q)));
    list.sort((a, b) => sort === 'pack' ? b.pack - a.pack
      : sort === 'cat' ? a.cat.localeCompare(b.cat) || a.name.localeCompare(b.name)
      : a.name.localeCompare(b.name));

    $('#count').textContent = list.length + (list.length === 1 ? ' product' : ' products');
    $('#grid').innerHTML = list.length ? list.map(p => {
      const c = catOf(p.cat);
      return `<article class="prod">
        <div class="img" style="background:${c.c}22">${boxArt(c.c)}</div>
        <div class="body">
          <span class="stock ${p.stock === 'low' ? 'low' : 'in'}">${p.stock === 'low' ? 'Low stock' : 'In stock'}</span>
          <h3>${esc(p.name)}</h3>
          <div class="meta"><span>${esc(c.name)}</span><span>Case of ${Number(p.pack)}</span><span>EAN ${esc(p.ean)}</span></div>
          <span class="lock">Trade price on approval</span>
          <div class="add">
            <input type="number" min="1" max="999" value="1" aria-label="Cases of ${esc(p.name)}" id="qty-${esc(p.id)}">
            <button class="btn" data-add="${esc(p.id)}">Add to quote</button>
          </div>
        </div></article>`;
    }).join('')
      : '<p class="mute">No products match. Try another search, or <a href="contact.html">ask us to source it</a>.</p>';
  }

  $('#q').addEventListener('input', drawGrid);
  $('#sort').addEventListener('change', drawGrid);
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('[data-chip]'); if (!b) return;
    activeCat = b.dataset.chip;
    history.replaceState(null, '', activeCat === 'all' ? location.pathname : '#' + activeCat);
    drawChips(); drawGrid();
  });
  $('#grid').addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    const id = b.dataset.add;
    const n = Math.min(999, Math.max(1, parseInt(document.getElementById('qty-' + id).value, 10) || 1));
    const quote = getQuote();
    quote[id] = Math.min(9999, (quote[id] || 0) + n);
    setQuote(quote);
    b.textContent = 'Added ✓';
    setTimeout(() => { b.textContent = 'Add to quote'; }, 1400);
  });

  drawChips(); drawGrid();
})();
