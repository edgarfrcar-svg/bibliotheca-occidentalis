#!/usr/bin/env python3
"""Prints the shop key for every book and bundle on the site, and whether js/shop-config.js has an entry for it.
Run from the site folder:  python3 tools/list-books.py"""
import re, glob, os, html, unicodedata
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg = open(os.path.join(root, 'js', 'shop-config.js'), encoding='utf-8').read()
# only look at the live part of the config, not comments
live = re.sub(r'/\*.*?\*/', '', cfg, flags=re.S)
def slug(t):
    t = unicodedata.normalize('NFD', html.unescape(t)); t = ''.join(c for c in t if not unicodedata.combining(c))
    t = t.replace('\u2019', '').replace("'", '').lower().replace('&', ' and ')
    t = re.sub(r'^\s*the\s+', '', t); return re.sub(r'[^a-z0-9]+', '-', t).strip('-')
def has(k): return re.search(r'["\']%s["\']\s*:' % re.escape(k), live) is not None
rows = []
for f in sorted(glob.glob(os.path.join(root, 'catalogue', '*.html'))):
    k = os.path.basename(f)[:-5]; s = open(f, encoding='utf-8').read(); t = re.search(r'<h1>(.*?)</h1>', s, re.S)
    rows.append(('book page', k, re.sub('<.*?>', '', t.group(1)) if t else k))
seen = {r[1] for r in rows}
for f in sorted(glob.glob(os.path.join(root, 'collections', '*.html'))):
    s = open(f, encoding='utf-8').read(); tr = os.path.basename(f)[:-5]
    for li in re.findall(r'<li class="a-book[^"]*">.*?</li>', s, re.S):
        t = re.search(r'<p class="a-t">(.*?)</p>', li, re.S); a = re.search(r'catalogue/([^/."#?]+)\.html', li)
        if not t: continue
        title = re.sub('<.*?>', '', t.group(1)); k = a.group(1) if a else slug(title)
        if k not in seen: rows.append(('shelf: ' + tr, k, title)); seen.add(k)
b = open(os.path.join(root, 'bundles.html'), encoding='utf-8').read()
for k, t in re.findall(r'<article class="bundle" id="([^"]+)".*?<h2[^>]*>(.*?)</h2>', b, re.S): rows.append(('bundle', k, re.sub('<.*?>', '', t)))
print('%-22s %-34s %-9s %s' % ('WHERE', 'KEY (use in shop-config.js)', 'IN CONFIG', 'TITLE'))
for w, k, t in rows:
    kind = 'bundles' if w == 'bundle' else 'books'
    print('%-22s %-34s %-9s %s' % (w, k, 'yes' if has(k) else 'no', html.unescape(t)))
print('\n"no" is fine: those items show as forthcoming until you add an entry.')
