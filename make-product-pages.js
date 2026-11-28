// Builds p/<id>.html for each product in index.html.
// Each page carries Open Graph tags so a WhatsApp message containing its link
// shows the product photo as a preview, then forwards visitors to the product on the site.
// Run after changing products or the site address:  node make-product-pages.js
const fs = require('fs');
const path = require('path');

const SITE = 'https://tariqod0.github.io/flower-oasis/';
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const re = /\{img:'(p\d\d)'.*?ar:\['([^']+)','([^']+)'\]/g;
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

fs.mkdirSync(path.join(__dirname, 'p'), { recursive: true });
let n = 0;
for (const [, img, name, desc] of html.matchAll(re)) {
  const imgUrl = `${SITE}img/ig/${img}.jpg`;
  const page = `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)} | وردة الواحة</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="product">
<meta property="og:site_name" content="وردة الواحة | Flower Oasis">
<meta property="og:title" content="${esc(name)} — وردة الواحة">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${imgUrl}">
<meta property="og:image:secure_url" content="${imgUrl}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:url" content="${SITE}p/${img}.html">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0; url=../#item-${img}">
<style>body{margin:0;font-family:system-ui,sans-serif;background:#F4F6F2;color:#16251B;text-align:center;padding:24px}img{max-width:360px;width:100%;border-radius:16px}a{color:#1F4D2E;font-weight:600}</style>
</head><body>
<img src="../img/ig/${img}.jpg" alt="${esc(name)}">
<h1 style="font-size:22px">${esc(name)}</h1>
<p>${esc(desc)}</p>
<p><a href="../#item-${img}">عرض في موقع وردة الواحة</a></p>
</body></html>
`;
  fs.writeFileSync(path.join(__dirname, 'p', `${img}.html`), page);
  n++;
}
console.log(`wrote ${n} product pages`);
