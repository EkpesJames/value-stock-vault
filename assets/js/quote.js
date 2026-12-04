/* ValueStockVault — Quote list page */
(function () {
  'use strict';
  const { $, esc, store, getQuote, setQuote } = window.VSV;
  const PRODUCTS = window.VSV_PRODUCTS;
  const find = id => PRODUCTS.find(p => p.id === id);

  function draw() {
    const quote = getQuote();
    const ids = Object.keys(quote).filter(find);
    if (!ids.length) {
      $('#qwrap').innerHTML = '<p class="mute">Your quote list is empty.</p><a class="btn" href="catalogue.html">Browse the catalogue</a>';
      return;
    }
    $('#qwrap').innerHTML = `
      <table class="ql"><thead><tr><th>Product</th><th class="n">Cases</th><th class="n">Units</th><th></th></tr></thead>
      <tbody>${ids.map(id => {
        const p = find(id), n = Number(quote[id]) || 0;
        return `<tr><td>${esc(p.name)}</td><td class="n">${n}</td><td class="n">${n * p.pack}</td>
          <td class="n"><button class="x" data-rm="${esc(id)}">Remove</button></td></tr>`;
      }).join('')}</tbody></table>
      <div class="row-btns"><button class="btn hot" id="sendQuote">Request pricing for this list</button>
      <button class="btn ghost" id="clearQuote">Clear list</button></div>`;
  }

  $('#qwrap').addEventListener('click', e => {
    const rm = e.target.closest('[data-rm]');
    if (rm) { const q = getQuote(); delete q[rm.dataset.rm]; setQuote(q); draw(); return; }
    if (e.target.id === 'clearQuote') { setQuote({}); draw(); return; }
    if (e.target.id === 'sendQuote') {
      const q = getQuote();
      const lines = Object.keys(q).map(id => {
        const p = find(id);
        return p ? `- ${p.name} (EAN ${p.ean}): ${q[id]} case(s) of ${p.pack}` : '';
      }).filter(Boolean);
      // Hand the list to the contact form
      store.set('vsv-quote-msg', 'Please quote trade pricing and availability for:\n' + lines.join('\n'));
      location.href = 'contact.html';
    }
  });

  draw();
})();
