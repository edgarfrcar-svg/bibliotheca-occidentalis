/* Payment sections: reads js/shop-config.js and builds a purchase panel for every book page,
   every book on the alcove shelves, and every bundle. No payment data passes through this site:
   the Buy button sends the reader to the hosted checkout link you set in the config.

   Supports:
   - Single format: { status, price, payLink, format, note }
   - Multi-format:  { status, formats: [ { label, price, payLink }, ... ], note }
     e.g. Paperback + Hardcover with separate Amazon links.
*/
(function () {
  var S = window.SHOP || {}; S.books = S.books || {}; S.bundles = S.bundles || {};
  var CUR = S.currency || 'USD', MAIL = S.contactEmail || '';
  function money(n) { try { return new Intl.NumberFormat(undefined, { style: 'currency', currency: CUR }).format(n); } catch (e) { return CUR + ' ' + Number(n).toFixed(2); } }
  function slug(t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').toLowerCase().replace(/&amp;|&/g, ' and ').replace(/^\s*the\s+/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function link(u) { return typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u) ? u : ''; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function isAmazon(u) { return /amazon\.(com|ca|co\.uk|de|fr|it|es|com\.au)\//i.test(u || ''); }

  /* Normalise a config entry into { st, formats:[{label,price,url}], note, available, e } */
  function resolve(kind, key) {
    var e = (S[kind] || {})[key] || {}, st = e.status || 'forthcoming';
    var formats = [];
    if (Array.isArray(e.formats) && e.formats.length) {
      e.formats.forEach(function (f) {
        var p = typeof f.price === 'number' && f.price > 0 ? f.price : null;
        var u = link(f.payLink);
        if (p && u) formats.push({ label: f.label || f.format || 'Edition', price: p, url: u });
      });
    } else {
      var p = typeof e.price === 'number' && e.price > 0 ? e.price : null;
      var u = link(e.payLink);
      if (p && u) formats.push({ label: e.format || 'Edition', price: p, url: u });
    }
    if ((st === 'for-sale' || st === 'preorder') && !formats.length) {
      if (window.console) console.warn('[shop] "' + key + '" is ' + st + ' but needs at least one format with price + https payLink. Showing as forthcoming.');
      st = 'forthcoming';
    }
    if (['forthcoming', 'preorder', 'for-sale', 'sold-out'].indexOf(st) < 0) st = 'forthcoming';
    return { st: st, formats: formats, note: e.note || '', available: e.available || '', e: e };
  }

  var LABEL = { 'forthcoming': 'Forthcoming', 'preorder': 'Pre-order', 'for-sale': 'In stock', 'sold-out': 'Sold out' };
  function mail(subject) { return MAIL ? 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) : ''; }

  function lowestPrice(r) {
    if (!r.formats.length) return null;
    return Math.min.apply(null, r.formats.map(function (f) { return f.price; }));
  }

  function panel(r, title, key, tag) {
    var s = el('section', 'buy buy--' + r.st); s.setAttribute('aria-labelledby', 'buy-h-' + key); s.setAttribute('data-buy-state', r.st);
    var h = el(tag || 'h2', 'buy-h sc', 'Purchase'); h.id = 'buy-h-' + key; s.appendChild(h);

    var row = el('div', 'buy-row'), price = el('p', 'buy-price');
    var low = lowestPrice(r);
    if (low && r.st !== 'forthcoming') {
      price.textContent = r.formats.length > 1 ? 'From ' + money(low) : money(low);
    } else {
      price.textContent = 'Not yet on sale';
      price.className += ' buy-price--none';
    }
    row.appendChild(price); row.appendChild(el('p', 'buy-status', LABEL[r.st])); s.appendChild(row);

    if (r.st === 'preorder' && r.available) s.appendChild(el('p', 'buy-note', 'Expected ' + r.available));

    var act = el('div', 'buy-actions');
    if (r.st === 'for-sale' || r.st === 'preorder') {
      r.formats.forEach(function (f) {
        var isAmz = isAmazon(f.url);
        var btnLabel = (r.st === 'preorder' ? 'Pre-order · ' : '') + f.label + ' · ' + money(f.price);
        if (isAmz && r.st !== 'preorder') btnLabel = f.label + ' · ' + money(f.price);
        var a = el('a', 'btn-buy', btnLabel);
        a.href = f.url; a.rel = 'noopener sponsored'; a.target = '_blank';
        if (isAmz) a.setAttribute('data-amazon', '1');
        act.appendChild(a);
      });
    } else {
      var b = el('button', 'btn-buy', r.st === 'sold-out' ? 'Sold out' : 'Not yet on sale'); b.type = 'button'; b.disabled = true; act.appendChild(b);
      var m = mail((r.st === 'sold-out' ? 'Reprint enquiry: ' : 'Notify me: ') + title);
      if (m) { var n = el('a', 'buy-alt', r.st === 'sold-out' ? 'Ask about a reprint' : 'Tell me when it is available'); n.href = m; act.appendChild(n); }
    }
    s.appendChild(act);

    if (r.note && r.st !== 'forthcoming') s.appendChild(el('p', 'buy-note', r.note));

    if (r.st === 'for-sale' || r.st === 'preorder') {
      var anyAmazon = r.formats.some(function (f) { return isAmazon(f.url); });
      var fine = anyAmazon
        ? 'As an Amazon Associate we earn from qualifying purchases. Price and availability are shown on Amazon and may change.'
        : (r.formats.some(function (f) { return /\.stripe\.com\//.test(f.url); })
            ? 'Payment is taken on Stripe’s secure checkout page. Shipping and tax, where they apply, are shown before you pay.'
            : 'Payment is taken on the payment provider’s secure checkout page.');
      s.appendChild(el('p', 'buy-fine', fine));
    }
    return s;
  }

  /* 1. Book pages: <article class="book" data-book="slug"> */
  var art = document.querySelector('article[data-book]');
  if (art) {
    var key = art.getAttribute('data-book'), r = resolve('books', key), h1 = art.querySelector('h1'), title = h1 ? h1.textContent.trim() : key, rec = art.querySelector('.record');
    var p = panel(r, title, key, 'h2'); if (rec && rec.parentNode) rec.parentNode.insertBefore(p, rec.nextSibling); else art.appendChild(p);
    var low = lowestPrice(r);
    [].forEach.call(art.querySelectorAll('.record > div'), function (row) {
      var dt = row.querySelector('dt'), dd = row.querySelector('dd'); if (!dt || !dd) return;
      if (dt.textContent === 'Price' && low && r.st !== 'forthcoming') {
        dd.textContent = r.formats.length > 1 ? 'From ' + money(low) : money(low);
      }
      if (dt.textContent === 'Availability' && r.st !== 'forthcoming') dd.textContent = LABEL[r.st];
      if (dt.textContent === 'Binding' && r.formats.length) {
        dd.textContent = r.formats.map(function (f) { return f.label; }).join(' / ');
      }
    });
    if (r.st !== 'forthcoming' && low) {
      var by = art.querySelector('.by'), ld = { '@context': 'https://schema.org', '@type': 'Product', name: title, brand: { '@type': 'Brand', name: 'Bibliotheca Occidentalis' },
        offers: { '@type': 'Offer', price: String(low), priceCurrency: CUR, url: location.href.split('#')[0], availability: 'https://schema.org/' + (r.st === 'for-sale' ? 'InStock' : r.st === 'preorder' ? 'PreOrder' : 'OutOfStock') } };
      if (by) ld.author = { '@type': 'Person', name: by.textContent.trim() };
      var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.text = JSON.stringify(ld); document.head.appendChild(sc);
    }
  }

  /* 2. Alcove shelves: every .a-book gets its state, and a Buy link when it is on sale */
  [].forEach.call(document.querySelectorAll('.a-book'), function (li) {
    var t = li.querySelector('.a-t'), cap = li.querySelector('.a-cap'); if (!t || !cap) return;
    var a = li.querySelector('a[href*="catalogue/"]'), m = a && a.getAttribute('href').match(/catalogue\/([^\/.#?]+)\.html/), key = m ? m[1] : slug(t.textContent), r = resolve('books', key);
    li.setAttribute('data-book', key); li.setAttribute('data-buy-state', r.st);
    var pill = li.querySelector('.a-status');
    var low = lowestPrice(r);
    if (r.st !== 'forthcoming') {
      if (pill) { pill.textContent = LABEL[r.st]; pill.classList.add('in'); }
      if ((r.st === 'for-sale' || r.st === 'preorder') && low) {
        var first = r.formats[0];
        var b = el('a', 'a-buy', (r.st === 'preorder' ? 'Pre-order · ' : 'Buy · ') + money(low));
        b.href = first.url; b.rel = 'noopener sponsored'; b.target = '_blank';
        cap.appendChild(b);
      }
    }
  });

  /* 3. Bundles: <article class="bundle" id="key"> */
  [].forEach.call(document.querySelectorAll('article.bundle[id]'), function (bn) {
    var key = bn.id, r = resolve('bundles', key), h = bn.querySelector('h2'), box = bn.querySelector('.bundle-text'); if (!box) return;
    var anchor = box.querySelector('.status') || box.querySelector('.links'), p = panel(r, (h ? h.textContent.trim() : key) + ' bundle', 'bundle-' + key, 'h3');
    if (r.st !== 'forthcoming') { var st = box.querySelector('.status'); if (st) st.style.display = 'none'; }
    box.insertBefore(p, anchor);
  });

  /* 4. Footer line */
  if (S.siteNote) [].forEach.call(document.querySelectorAll('.colophon p'), function (p) { if (/foundation site/i.test(p.textContent)) p.textContent = S.siteNote; });
})();
