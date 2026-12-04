/* ValueStockVault — Contact and Trade Application forms
   Validation, spam honeypot, resubmit throttle, optional email endpoint. */
(function () {
  'use strict';
  const { $, store, setQuote, config } = window.VSV;
  const ENDPOINT = config.FORM_ENDPOINT;

  // Prefill the contact form when arriving from the quote list
  const contact = $('#contactForm');
  if (contact) {
    const msg = store.get('vsv-quote-msg', null);
    if (msg) {
      $('#cmsg').value = msg;
      contact.subject.value = 'Quote request';
      store.del('vsv-quote-msg');
    }
  }

  function wire(form, okText) {
    if (!form) return;
    const msg = form.querySelector('.msg');
    let last = 0;

    form.addEventListener('submit', async e => {
      e.preventDefault();
      msg.className = 'msg';

      if (form.website_url.value) return; // hidden field only bots fill in

      if (!form.checkValidity()) {
        msg.className = 'msg err';
        msg.textContent = 'Please complete the highlighted fields.';
        form.reportValidity();
        return;
      }
      if (Date.now() - last < 30000) {
        msg.className = 'msg err';
        msg.textContent = 'Please wait a moment before sending again.';
        return;
      }
      last = Date.now();

      const data = Object.fromEntries(new FormData(form));
      delete data.website_url;
      data.form = form.id === 'applyForm' ? 'Trade application' : 'Contact';

      if (!ENDPOINT) {
        msg.className = 'msg ok';
        msg.textContent = 'Preview mode: your details passed validation, but nothing was sent. Set FORM_ENDPOINT in assets/js/config.js to receive messages by email.';
        return;
      }

      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true;
      try {
        const r = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        if (!r.ok) throw new Error('Bad response');
        form.reset();
        msg.className = 'msg ok';
        msg.textContent = okText;
        if (data.subject === 'Quote request') setQuote({});
      } catch (err) {
        msg.className = 'msg err';
        msg.textContent = "Sorry, that didn't send. Please email " + config.company.email + '.';
      } finally {
        btn.disabled = false;
      }
    });
  }

  wire(contact, "Thank you. We've received your message and will reply within one working day.");
  wire($('#applyForm'), "Application received. We'll verify your details and email you within one working day.");
})();
