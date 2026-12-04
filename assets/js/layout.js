/* ============================================================
   ValueStockVault — shared layout
   Builds the header, footer, cookie banner and back-to-top button
   on every page, fills in company details from config.js, and
   exposes small helpers (window.VSV) for the page scripts.
   ============================================================ */
(function () {
  'use strict';
  const C = window.VSV_CONFIG;
  const CATS = window.VSV_CATS || [];

  /* ---------- helpers shared with page scripts ---------- */
  const $ = (s, root) => (root || document).querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };
  const getQuote = () => store.get('vsv-quote', {});
  const setQuote = q => { store.set('vsv-quote', q); updateQuoteCount(); };
  function updateQuoteCount() {
    const n = Object.values(getQuote()).reduce((s, v) => s + v, 0);
    const el = $('#qcount'); if (el) el.textContent = n;
  }
  window.VSV = { $, esc, store, getQuote, setQuote, updateQuoteCount, config: C };

  /* ---------- header ---------- */
  const NAV = [
    ['index.html', 'Home', 'home'],
    ['about.html', 'About us', 'about'],
    ['catalogue.html', 'Product catalogue', 'catalogue'],
    ['delivery-policy.html', 'Delivery', 'delivery'],
    ['returns-policy.html', 'Returns', 'returns'],
    ['contact.html', 'Contact us', 'contact']
  ];
  const current = document.body.dataset.page;
  const logo = '<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect x="1" y="1" width="32" height="32" rx="8" fill="#2340d8"/><circle cx="17" cy="17" r="9" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="17" cy="17" r="2.6" fill="#ff6a3d"/><path d="M17 8v4M17 22v4M8 17h4M22 17h4" stroke="#fff" stroke-width="2.5"/></svg>';

  const header = `
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="ValueStockVault home">${logo}<span>Value<b>Stock</b>Vault</span></a>
    <nav class="nav" id="nav" aria-label="Main">
      ${NAV.map(([href, label, id]) => `<a href="${href}"${id === current ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
    </nav>
    <a class="btn ghost qbtn" href="quote.html" aria-label="Open quote list"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10" fill="none" stroke="currentColor" stroke-width="2"/></svg><span class="lbl">Quote list</span><span id="qcount">0</span></a>
    <button class="menu" id="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu">☰</button>
  </div>
</header>`;

  /* ---------- footer ---------- */
  const footer = `
<footer class="band">
  <div class="wrap">
    <div class="fgrid">
      <div>
        <p class="fbrand">ValueStockVault</p>
        <p>Wholesale supply of fast-moving retail stock for UK independent businesses. Trade only.</p>
        <p><a data-co="email" data-mail></a><br>Mon–Fri 9:00–17:30</p>
      </div>
      <div><h3>Company</h3><ul>
        <li><a href="index.html">Home</a></li><li><a href="about.html">About us</a></li>
        <li><a href="catalogue.html">Product catalogue</a></li><li><a href="contact.html">Contact us</a></li>
        <li><a href="apply.html">Trade account</a></li></ul></div>
      <div><h3>Policies</h3><ul>
        <li><a href="returns-policy.html">Return Policy</a></li><li><a href="delivery-policy.html">Delivery Policy</a></li>
        <li><a href="privacy-policy.html">Privacy Policy</a></li><li><a href="terms-and-conditions.html">Terms &amp; Conditions</a></li>
        <li><a href="#" id="cookieSettings">Cookie settings</a></li></ul></div>
      <div><h3>Departments</h3><ul>
        ${CATS.map(c => `<li><a href="catalogue.html#${c.id}">${esc(c.name)}</a></li>`).join('')}</ul></div>
    </div>
    <div class="legal">
      <dl class="fdetails">
        <div><dt>Registered name</dt><dd data-co="legalName"></dd></div>
        <div><dt>Company number</dt><dd data-co="number"></dd></div>
        <div class="wide"><dt>Registered office</dt><dd data-co="address"></dd></div>
        <div><dt>VAT number</dt><dd data-co="vat"></dd></div>
        <div><dt>ICO registration</dt><dd data-co="ico"></dd></div>
        <div><dt>Who we supply</dt><dd>Independent retailers, pharmacies, convenience stores, online sellers</dd></div>
        <div><dt>Coverage</dt><dd>United Kingdom</dd></div>
      </dl>
      <p class="copy">© <span id="yr"></span> <span data-co="legalName"></span>. Registered in England and Wales. All rights reserved. Product names and trademarks belong to their respective owners.</p>
    </div>
  </div>
</footer>
<div class="cookie" id="cookie" role="dialog" aria-label="Cookie choices">
  <strong>Cookies</strong>
  <p class="cookie-text">We use essential cookies to run this site. With your permission we'd also use analytics cookies to improve it. See our <a href="privacy-policy.html">Privacy Policy</a>.</p>
  <div><button class="btn" id="ckAccept">Accept all</button><button class="btn ghost" id="ckReject">Essential only</button></div>
</div>
<button class="totop" id="totop" aria-label="Back to top">↑</button>`;

  document.body.insertAdjacentHTML('afterbegin', header);
  $('#main').insertAdjacentHTML('afterend', footer);

  /* ---------- company details from config ---------- */
  const isPlaceholder = v => C.placeholders.some(p => String(v).startsWith(p));
  document.querySelectorAll('[data-co]').forEach(el => {
    const v = C.company[el.dataset.co] || '';
    el.textContent = v;
    if (isPlaceholder(v)) el.classList.add('ph');
    if (el.hasAttribute('data-mail')) el.href = 'mailto:' + v;
    if (el.hasAttribute('data-tel')) el.href = 'tel:' + v.replace(/[^\d+]/g, '').replace('+440', '+44');
  });

  /* ---------- dates ---------- */
  const now = new Date();
  $('#yr').textContent = now.getFullYear();
  document.querySelectorAll('.yr-date').forEach(s => { s.textContent = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); });

  /* ---------- mobile menu ---------- */
  $('#menu').addEventListener('click', () => {
    const open = $('#nav').classList.toggle('open');
    $('#menu').setAttribute('aria-expanded', String(open));
  });

  /* ---------- cookie banner ---------- */
  const ck = $('#cookie');
  if (!store.get('vsv-cookie', null)) ck.classList.add('show');
  $('#ckAccept').addEventListener('click', () => { store.set('vsv-cookie', 'all'); ck.classList.remove('show'); });
  $('#ckReject').addEventListener('click', () => { store.set('vsv-cookie', 'essential'); ck.classList.remove('show'); });
  $('#cookieSettings').addEventListener('click', e => { e.preventDefault(); ck.classList.add('show'); });

  /* ---------- back to top ---------- */
  const tt = $('#totop');
  addEventListener('scroll', () => tt.classList.toggle('show', scrollY > 600), { passive: true });
  tt.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  updateQuoteCount();
})();
