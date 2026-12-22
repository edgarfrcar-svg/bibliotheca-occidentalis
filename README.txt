Bibliotheca Occidentalis: website
=================================
Open index.html in any browser. No build step. To publish, upload the folder to any static host.

Collections: nine tradition cards (collections.html), each opening its own themed alcove (collections/*.html):
  Ancient Greece, The Roman Empire, The Early Church, The Medieval Church,
  The Italian Renaissance, The British Empire, The Kingdom of France,
  The Holy Roman Empire, and Tsarist Russia.
Titles already in the catalogue link to their records; the rest are forthcoming and use house-style cover drawings.

Collection cards show one selected artwork each. The images are visible immediately and do not change on hover or keyboard focus; they load eagerly. Artwork sources and rights notes are in ASSET-CREDITS.md. The alcoves retain their tradition-specific ornaments and backdrops.

Each alcove now opens into its own library room: marble and bronze for Greece, travertine and imperial red for Rome, basilica mosaic and Gothic stone for the churches, Renaissance plaster, Tudor oak, Versailles gilt, imperial timber, or Russian lacquer. Built-in bookcases, carved trim, floor treatments, and room titles follow each tradition. Each room carries a filled, metallic heraldic relief set into its medallion, with high-contrast shelf lettering and a brief reveal animation that respects reduced-motion settings.

Collection cards: arched artwork windows (echoing the alcove niche), a heraldic crest badge on each, volume pips (filled = in the catalogue), equal-height cards with the count pinned to the foot. If a remote painting fails to load, the card falls back to its crest on the tradition colour. Images still do not change on hover.
Alcoves: books stand on the shelf with a spine edge and gloss, numbered Vol. I-VIII, forthcoming titles slightly muted, status shown as a pill, plus a small legend under the intro.

About page: your text on a scroll. Contact: edgarfrcar@gmail.com. Binding: perfect binding.
Fonts load from Google Fonts (system serif fallback). New Commons card images load from Wikimedia Commons; the three local card paintings work offline. The framed color field remains visible if a remote image is unavailable.

Payments: every book page, shelf card and bundle has a Purchase section driven by js/shop-config.js (script: js/shop.js). Books are 'forthcoming' until you add a price and an https:// checkout link and set status to 'for-sale'. thanks.html is the page to send buyers to after payment. See SHOP-SETUP.md for the full steps, and run python3 tools/list-books.py to list every book's key.
