/* ============================================================
   ValueStockVault — site settings
   Edit your business details here. They appear in the footer,
   About page, Contact page and policies automatically.
   ============================================================ */
window.VSV_CONFIG = {
  // Paste a form-service endpoint (e.g. https://formspree.io/f/xxxxxxx)
  // to receive Contact and Trade Application submissions by email.
  // Leave empty to run the forms in preview mode (nothing is sent).
  FORM_ENDPOINT: '',

  company: {
    name: 'ValueStockVault',
    legalName: 'ValueStockVault Ltd',
    number: '00000000',                                   // Companies House number
    address: 'Unit 3 Mountbatten Business Centre, Millbrook Road East, Southampton, SO15 1HY, United Kingdom',
    vat: 'GB 000 0000 00',
    ico: 'ZA000000',                                      // ICO data-protection registration
    email: 'sales@valuestockvault.co.uk',
    privacyEmail: 'privacy@valuestockvault.co.uk',
    phone: '+44 (0)0000 000000',
    hours: 'Monday to Friday, 9:00–17:30 (UK time)'
  },

  // Values still matching these are highlighted yellow so you can spot them.
  placeholders: ['00000000', 'Your registered address', 'GB 000 0000 00', 'ZA000000', '+44 (0)0000 000000']
};
