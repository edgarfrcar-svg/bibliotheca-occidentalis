# Selling books on your site

Every book page, every book on the alcove shelves, and every bundle now has a **Purchase** section. Until you switch a book on, it shows "Not yet on sale" with a "Tell me when it is available" email link. Nothing here handles money or card numbers: the Buy button sends the reader to a checkout page (Stripe, Amazon, etc.).

You control everything from one file: **js/shop-config.js**.

---

## Amazon Associates (recommended editions)

The site is currently configured for **Amazon Associate** links on the major titles. Readers click “Buy on Amazon” and complete the purchase on Amazon; you earn a commission.

1. Apply at [affiliate-program.amazon.com](https://affiliate-program.amazon.com) (or the .ca / .co.uk site for your region). Approval can take a few days.
2. Once you have your Associate tag (it looks like `yourname-20`), open **js/shop-config.js** and replace every occurrence of `YOURTAG-20` with your real tag. One global find-and-replace is enough.
3. The prices shown on the site are approximate; Amazon’s live price and availability always take precedence (the fine print on each purchase panel says so).
4. Disclosure: the site already includes the required “As an Amazon Associate we earn from qualifying purchases” language via `siteNote` and the purchase-panel fine print.

You can mix Amazon links and Stripe Payment Links in the same config file. The button text and fine print adapt automatically.

---

## 1. One-time setup with Stripe (for your own editions)

1. Create a free account at stripe.com and complete the business details it asks for.
2. Stay in **test mode** (the toggle in the Stripe dashboard) until step 7. Test mode is where you try everything with fake cards.
3. In the dashboard, open **Payment Links** and create one link per book or bundle:
   - Add a product with the book's name and price (this is the real price charged; the number on your site must match it).
   - Turn on **collect shipping address** and add your shipping rate(s) for printed books.
   - Choose whether buyers can change the quantity.
   - Turn on tax collection if you need it (Stripe Tax is a paid add-on; you can also handle tax yourself).
   - In the link's after-payment settings, send buyers back to your site's **thanks.html** page (use your live web address once you have one).
   - For limited print runs, turn on **Limit the number of payments**. The link switches itself off after that many sales, and you can set a custom message for the deactivated link.
4. Copy each link's address (it looks like `https://buy.stripe.com/...`).
5. Open **js/shop-config.js** and fill in the book's entry (see section 2).
6. Test with Stripe's test card number **4242 4242 4242 4242** (any future expiry, any three-digit code, any postcode). Check that the order appears in the dashboard and that the thanks page opens.
7. When you are happy: switch Stripe to **live mode**, **recreate each Payment Link in live mode** (test links do not work for real payments), paste the new live addresses into the config, and upload the site again.

Never put a Stripe *secret key* in any file on the site. Payment Link addresses are public by design and are safe to publish.

---

## 2. Putting a book on sale (the routine)

Find the book's entry in `js/shop-config.js` and change it from this:

```js
"republic": { status: "forthcoming", price: null, payLink: "" },
```

to this:

```js
"republic": { status: "for-sale", price: 18, payLink: "https://buy.stripe.com/XXXXXXXX", format: "Paperback", note: "Ships within 5 working days" },
```

| Field | What it does |
|---|---|
| `status` | `"forthcoming"`, `"preorder"`, `"for-sale"` or `"sold-out"` |
| `price` | A number in the currency set at the top of the file (change `currency` there if needed) |
| `payLink` | The `https://` checkout address. Required for `preorder` and `for-sale` |
| `format` | Optional, e.g. "Paperback" |
| `available` | Optional, for pre-orders, e.g. "March 2027" |
| `note` | Optional short line, e.g. "Ships within 5 working days" |

If a book is marked `for-sale` or `preorder` but is missing a price or a valid `https://` link, the site shows it as "Not yet on sale" instead of a broken button, and prints a warning in the browser console.

What changes automatically when a book goes on sale: the Purchase section on its page, the Price and Availability rows in its record, the status pill and a Buy link on its shelf card, and search-engine product details.

Bundles work the same way, in the `bundles` section of the config, using the bundle's id (for example `"greek-philosophy"`).

To see the key for every book and bundle on the site, run `python3 tools/list-books.py` in the site folder. (Or just ask me.)

---

## 3. Adding a new book

- **A book on an alcove shelf:** add it to that tradition's page like the others. It gets a Purchase state automatically. Its key is its title in lowercase with spaces as hyphens, accents and apostrophes removed, and a leading "the" dropped (for example, "The Pilgrim's Progress" becomes `pilgrims-progress`). Add a config entry when you are ready to sell it.
- **A book with its own page:** copy an existing page in `catalogue/` (for example `republic.html`), change the text and cover, keep `data-book="..."` on the `<article>` and set it to the new file name without `.html`. Add the same key to the config. Then link the page from the catalogue and shelf as the others are.
- Run `python3 tools/list-books.py` afterwards to confirm the key matches.

---

## 4. Stock and sold-out

A static site cannot count stock by itself. The routine:

1. Set **Limit the number of payments** on the Stripe link to your print run. Stripe switches the link off when it is reached, so you can never oversell.
2. When it sells out, change the book's `status` to `"sold-out"` in the config and upload the site. The page then shows "Sold out" with an "Ask about a reprint" link.
3. On a reprint, create a new Payment Link (or raise the limit), update the config and set `status` back to `"for-sale"`.

If you ever sell many titles at volume, a shop platform such as Shopify, or a custom checkout with a small backend, can track stock automatically.

---

## 5. Orders and shipping

- Stripe emails you for each payment, and the dashboard lists every order with the buyer's name, email and shipping address.
- You ship the book yourself and can email the buyer the tracking number.
- Refunds are issued from the dashboard.
- Payments reach your bank account on Stripe's payout schedule.

---

## 6. Before taking real money

- Test every link in test mode first (section 1, step 6).
- Add a short page covering shipping times, returns and refunds, and privacy, and link it from the footer. Buyers expect it, and Stripe may ask for it.
- Check your local rules on sales tax and on registering a business, and decide how you will handle shipping costs.
- Put your real web address into each link's after-payment redirect.
- Change the footer sentence ("This is a foundation site: no orders are taken here yet.") by setting `siteNote` in the config, for example: `siteNote: "Orders are taken through secure Stripe checkout."`
- Edit the Price and Availability wording on pages only through the config: the script overwrites those two rows when a book is on sale.

---

## 7. Using something other than Stripe

`payLink` accepts any secure `https://` checkout address. PayPal, Lemon Squeezy, Gumroad, Shopify Buy Buttons and others all give you one. Paste it in the same field. Only the small print under the Buy button changes (it says "the payment provider's secure checkout page" for non-Stripe links).

---

## 8. Updating the live site

Upload the whole folder again to your host (for example Netlify, Cloudflare Pages or GitHub Pages). Changes to `js/shop-config.js` take effect as soon as the new files are live. If a visitor still sees the old version, a hard refresh clears their cache.

---

## Troubleshooting

| Symptom | Likely cause |
|---|---|
| A book still says "Not yet on sale" | Status is not `for-sale`/`preorder`, or the price is missing or zero, or the link does not start with `https://`. Open the browser console for a warning |
| A shelf card has no Buy link | The key does not match. Run `tools/list-books.py` and copy the key exactly |
| Buyers see a "link is no longer active" message | The payment limit was reached, or the link was switched off in Stripe. Set the book to `sold-out` or raise the limit |
| Price on the site differs from the checkout page | The site number and the Stripe product price are separate. Change both |
| Test payment worked but live does not | You pasted a test-mode link. Recreate it in live mode |
