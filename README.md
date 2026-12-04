# ValueStockVault website

A static, multi-page website for ValueStockVault (UK wholesale). No build step and no frameworks. It is plain HTML, CSS and JavaScript.

## Run it locally

**Option 1: just open it.** Double-click `index.html`. Every page, the catalogue, the quote list and the forms work straight from your disk.

**Option 2: a local web server.** This behaves exactly like the live site.

```bash
cd ValueStockVault-website
python3 -m http.server 8080
# then open http://localhost:8080
```

(Alternatively, `npx serve .` works if you use Node.)

## Folder structure

```
index.html                  Home
about.html                  About us
catalogue.html              Product catalogue
quote.html                  Quote list
contact.html                Contact us
apply.html                  Trade account application
returns-policy.html         Return Policy
delivery-policy.html        Delivery Policy
privacy-policy.html         Privacy Policy
terms-and-conditions.html   Terms & Conditions
_headers                    Security headers (Netlify / Cloudflare Pages)
assets/
  css/styles.css            All styling
  img/favicon.svg           Browser tab icon
  js/config.js              ← YOUR COMPANY DETAILS + form endpoint
  js/products.js            ← YOUR DEPARTMENTS + PRODUCT RANGE
  js/layout.js              Header, footer, cookie banner (shared by every page)
  js/home.js                Home page department tiles
  js/catalogue.js           Catalogue search / filter / sort / add-to-quote
  js/quote.js               Quote list page
  js/forms.js               Contact + trade application forms
```

## Everyday edits

| To change… | Edit |
|---|---|
| Company number, registered address, VAT, ICO, email, phone, hours | `assets/js/config.js` |
| Products, case sizes, barcodes, stock status, departments | `assets/js/products.js` |
| Menu links or footer layout | `assets/js/layout.js` |
| Colours, fonts, spacing | `assets/css/styles.css` (colour variables at the top) |
| Page wording | the page's own `.html` file |

Details still set to placeholder values are highlighted yellow on the site, so you can't miss them.

## Make the forms send email

The forms validate input but send nothing until you connect a form service:

1. Create a free form at https://formspree.io (or a similar service).
2. Copy its endpoint, for example `https://formspree.io/f/abcdwxyz`.
3. Paste it into `FORM_ENDPOINT` in `assets/js/config.js`.

If you use a service other than Formspree, also add its domain to `connect-src` in `_headers`.

## Going live

Upload the whole folder to any static host:

- **Netlify / Cloudflare Pages:** drag and drop the folder. The `_headers` file is applied automatically.
- **GitHub Pages:** push the folder to a repo and enable Pages.
- **AWS S3 + CloudFront:** upload to a bucket and add the headers from `_headers` as a CloudFront response-headers policy.

Always serve over HTTPS.

## Security built in

- Every value from the product list or forms is escaped before display, so no HTML injection.
- No inline JavaScript, so `_headers` can use a strict Content-Security-Policy (`script-src 'self'`).
- Forms have a hidden honeypot field against bots, a 30-second resubmit throttle and length/format limits.
- `_headers` adds HSTS, clickjacking protection, MIME-sniffing protection, a referrer policy and a permissions policy.
- No personal data is stored in the browser. Only the quote list and cookie choice are kept in `localStorage`.

## Before launch checklist

- [ ] Real details in `assets/js/config.js` (no yellow highlights left)
- [ ] Real product range in `assets/js/products.js`
- [ ] `FORM_ENDPOINT` set and a test submission received
- [ ] Policies reviewed by a solicitor (minimum order, delivery charges, restocking fee, deadlines)
- [ ] Domain connected with HTTPS
