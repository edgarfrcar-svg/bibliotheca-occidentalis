/* SHOP CONFIG: the only file you edit to sell books.
   Each book has one entry. Anything not listed here is treated as "forthcoming" automatically.

   status:   "forthcoming" | "preorder" | "for-sale" | "sold-out"
   formats:  array of { label, price, payLink }  — use for Paperback + Hardcover etc.
             (legacy single format still works: price + payLink + format)
   note:     optional short line shown under the buttons

   AMAZON ASSOCIATES:
   1. Create your account at affiliate-program.amazon.com
   2. Replace YOURTAG-20 with your real Associate tag (one find-and-replace).
*/
window.SHOP = {
  currency: "USD",
  contactEmail: "edgarfrcar@gmail.com",
  siteNote: "Recommended editions available via Amazon. As an Amazon Associate we earn from qualifying purchases.",

  books: {
    /* ========== Catalogue pages ========== */
    "republic": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 15, payLink: "https://www.amazon.com/dp/0872201368?tag=YOURTAG-20" },
        { label: "Hardcover", price: 37, payLink: "https://www.amazon.com/dp/0872201376?tag=YOURTAG-20" }
      ],
      note: "Hackett Classics · Grube/Reeve translation"
    },
    "politics": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 11.98, payLink: "https://www.amazon.com/dp/0140444211?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Sinclair/Saunders"
    },
    "peloponnesian-war": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 35, payLink: "https://www.amazon.com/dp/0684828154?tag=YOURTAG-20" },
        { label: "Hardcover", price: 46.06, payLink: "https://www.amazon.com/dp/1416590870?tag=YOURTAG-20" }
      ],
      note: "The Landmark Thucydides · Strassler edition with maps"
    },
    "confessions": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 17, payLink: "https://www.amazon.com/dp/0375700218?tag=YOURTAG-20" },
        { label: "Hardcover", price: 14.95, payLink: "https://www.amazon.com/dp/1565484681?tag=YOURTAG-20" }
      ],
      note: "Maria Boulding translation — widely regarded as the best modern English version"
    },
    "summa": {
      status: "for-sale",
      formats: [
        { label: "Complete set (Latin-English)", price: 479.95, payLink: "https://www.amazon.com/dp/1623400147?tag=YOURTAG-20" }
      ],
      note: "Aquinas Institute Opera Omnia · multi-volume leather-bound set"
    },
    "comedy": {
      status: "for-sale",
      formats: [
        { label: "Paperback (Inferno)", price: 17, payLink: "https://www.amazon.com/dp/0812970063?tag=YOURTAG-20" },
        { label: "Paperback (Purgatorio)", price: 17, payLink: "https://www.amazon.com/dp/0812972120?tag=YOURTAG-20" },
        { label: "Paperback (Paradiso)", price: 14.99, payLink: "https://www.amazon.com/dp/0812977262?tag=YOURTAG-20" }
      ],
      note: "Anthony Esolen verse translation · Modern Library (three volumes)"
    },
    "elements": {
      status: "for-sale",
      formats: [
        { label: "Hardcover", price: 19.53, payLink: "https://www.amazon.com/dp/1888009195?tag=YOURTAG-20" },
        { label: "Paperback", price: 33.66, payLink: "https://www.amazon.com/dp/1888009187?tag=YOURTAG-20" }
      ],
      note: "Green Lion Press · complete Elements in one volume (Heath translation)"
    },
    "principia": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 16.03, payLink: "https://www.amazon.com/dp/0520290747?tag=YOURTAG-20" }
      ],
      note: "University of California Press · Cohen/Whitman authoritative translation"
    },

    /* ========== Ancient Greece ========== */
    "iliad": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 12.98, payLink: "https://www.amazon.com/dp/0140275363?tag=YOURTAG-20" },
        { label: "Hardcover", price: 20.1, payLink: "https://www.amazon.com/dp/0670034312?tag=YOURTAG-20" }
      ],
      note: "Penguin / Viking · Robert Fagles translation"
    },
    "odyssey": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 11.51, payLink: "https://www.amazon.com/dp/0140268863?tag=YOURTAG-20" },
        { label: "Hardcover", price: 35, payLink: "https://www.amazon.com/dp/0670884783?tag=YOURTAG-20" }
      ],
      note: "Penguin / Viking · Robert Fagles translation"
    },
    "nicomachean-ethics": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 16.2, payLink: "https://www.amazon.com/dp/0872204642?tag=YOURTAG-20" },
        { label: "Hardcover", price: 48, payLink: "https://www.amazon.com/dp/0872204650?tag=YOURTAG-20" }
      ],
      note: "Hackett · Terence Irwin translation"
    },
    "oresteia": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 14, payLink: "https://www.amazon.com/dp/0872203901?tag=YOURTAG-20" }
      ],
      note: "Hackett · Peter Meineck translation"
    },

    /* ========== Rome ========== */
    "aeneid": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 9.12, payLink: "https://www.amazon.com/dp/0143105132?tag=YOURTAG-20" },
        { label: "Hardcover", price: 40, payLink: "https://www.amazon.com/dp/0670038032?tag=YOURTAG-20" }
      ],
      note: "Penguin / Viking · Robert Fagles translation"
    },
    "metamorphoses": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 10.74, payLink: "https://www.amazon.com/dp/014044789X?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · David Raeburn verse translation"
    },
    "meditations": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 8.18, payLink: "https://www.amazon.com/dp/0812968255?tag=YOURTAG-20" }
      ],
      note: "Modern Library · Gregory Hays translation"
    },
    "letters-to-lucilius": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 18, payLink: "https://www.amazon.com/dp/0140446133?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Seneca"
    },
    "city-of-god": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 14.17, payLink: "https://www.amazon.com/dp/0140448942?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Henry Bettenson translation"
    },
    "twelve-caesars": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 10.99, payLink: "https://www.amazon.com/dp/0140455167?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Suetonius"
    },
    "annals": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 17.51, payLink: "https://www.amazon.com/dp/0140440607?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Tacitus"
    },

    /* ========== Early & Medieval Church ========== */
    "on-the-incarnation": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 22, payLink: "https://www.amazon.com/dp/0881414271?tag=YOURTAG-20" }
      ],
      note: "SVS Press · St Athanasius"
    },
    "rule-of-saint-benedict": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 12, payLink: "https://www.amazon.com/dp/081462325X?tag=YOURTAG-20" }
      ],
      note: "Liturgical Press"
    },
    "proslogion": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 8.5, payLink: "https://www.amazon.com/dp/0872205657?tag=YOURTAG-20" }
      ],
      note: "Hackett · Anselm of Canterbury"
    },
    "revelations-of-divine-love": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 17.71, payLink: "https://www.amazon.com/dp/0140446737?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Julian of Norwich"
    },

    /* ========== Renaissance ========== */
    "prince": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 7.46, payLink: "https://www.amazon.com/dp/0140449159?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Machiavelli"
    },
    "discourses-on-livy": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 18, payLink: "https://www.amazon.com/dp/0192804731?tag=YOURTAG-20" }
      ],
      note: "Oxford World's Classics · Machiavelli"
    },
    "lives-of-the-artists": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 17, payLink: "https://www.amazon.com/dp/0140444602?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Vasari (selected lives)"
    },
    "decameron": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 11.48, payLink: "https://www.amazon.com/dp/0140449302?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Boccaccio"
    },
    "book-of-the-courtier": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 18, payLink: "https://www.amazon.com/dp/0140441921?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Castiglione"
    },

    /* ========== Britain ========== */
    "canterbury-tales": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 9.2, payLink: "https://www.amazon.com/dp/0140424385?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Chaucer"
    },
    "paradise-lost": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 11.18, payLink: "https://www.amazon.com/dp/0140424393?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · John Milton"
    },
    "pilgrims-progress": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 6.35, payLink: "https://www.amazon.com/dp/0141439718?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · John Bunyan"
    },
    "leviathan": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 14, payLink: "https://www.amazon.com/dp/0140431950?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Thomas Hobbes"
    },
    "second-treatise-of-government": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 12, payLink: "https://www.amazon.com/dp/0915144867?tag=YOURTAG-20" }
      ],
      note: "Hackett · John Locke"
    },
    "hamlet": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 6.51, payLink: "https://www.amazon.com/dp/074347712X?tag=YOURTAG-20" }
      ],
      note: "Folger Shakespeare Library edition"
    },
    "on-the-origin-of-species": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 12.49, payLink: "https://www.amazon.com/dp/0140439129?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Charles Darwin"
    },

    /* ========== France ========== */
    "discourse-on-method": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 10, payLink: "https://www.amazon.com/dp/0872204227?tag=YOURTAG-20" }
      ],
      note: "Hackett · René Descartes"
    },
    "pensees": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 8.99, payLink: "https://www.amazon.com/dp/0140446451?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Blaise Pascal"
    },
    "candide": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 11.44, payLink: "https://www.amazon.com/dp/0140455108?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Voltaire"
    },
    "social-contract": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 12, payLink: "https://www.amazon.com/dp/0143037498?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Jean-Jacques Rousseau"
    },
    "essays": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 16, payLink: "https://www.amazon.com/dp/014044602X?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Michel de Montaigne (selected)"
    },

    /* ========== Germany ========== */
    "critique-of-pure-reason": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 22, payLink: "https://www.amazon.com/dp/0521657296?tag=YOURTAG-20" }
      ],
      note: "Cambridge · Kant (Guyer/Wood translation)"
    },
    "on-the-freedom-of-a-christian": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 12, payLink: "https://www.amazon.com/dp/0800619472?tag=YOURTAG-20" }
      ],
      note: "Fortress Press · Martin Luther"
    },

    /* ========== Russia ========== */
    "crime-and-punishment": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 10.47, payLink: "https://www.amazon.com/dp/0679734503?tag=YOURTAG-20" },
        { label: "Hardcover", price: 28.39, payLink: "https://www.amazon.com/dp/0679420290?tag=YOURTAG-20" }
      ],
      note: "Vintage / Everyman · Pevear & Volokhonsky translation"
    },
    "brothers-karamazov": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 18, payLink: "https://www.amazon.com/dp/0374528373?tag=YOURTAG-20" },
        { label: "Hardcover", price: 9.6, payLink: "https://www.amazon.com/dp/0374119163?tag=YOURTAG-20" }
      ],
      note: "Farrar, Straus and Giroux · Pevear & Volokhonsky"
    },
    "war-and-peace": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 11.24, payLink: "https://www.amazon.com/dp/1400079985?tag=YOURTAG-20" },
        { label: "Hardcover", price: 56.9, payLink: "https://www.amazon.com/dp/0307266931?tag=YOURTAG-20" }
      ],
      note: "Vintage / Knopf · Pevear & Volokhonsky translation"
    },
    "anna-karenina": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 11.48, payLink: "https://www.amazon.com/dp/0143035002?tag=YOURTAG-20" },
        { label: "Hardcover", price: 22, payLink: "https://www.amazon.com/dp/067003469X?tag=YOURTAG-20" }
      ],
      note: "Penguin / Viking · Pevear & Volokhonsky"
    },
    "dead-souls": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 15.84, payLink: "https://www.amazon.com/dp/0140448071?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Gogol"
    },
    "canzoniere": { status: "for-sale", formats: [ { label: "Paperback", price: 10.16, payLink: "https://www.amazon.com/dp/0199540691?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "cherry-orchard": { status: "for-sale", formats: [ { label: "Paperback", price: 9.32, payLink: "https://www.amazon.com/dp/0140447334?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "didache": { status: "for-sale", formats: [ { label: "Paperback", price: 9.99, payLink: "https://www.amazon.com/dp/B0C6W1HCNR?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "eugene-onegin": { status: "for-sale", formats: [ { label: "Paperback", price: 10.21, payLink: "https://www.amazon.com/dp/0199538646?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "fathers-and-sons": { status: "for-sale", formats: [ { label: "Paperback", price: 13, payLink: "https://www.amazon.com/dp/014144133X?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "first-apology": { status: "for-sale", formats: [ { label: "Paperback", price: 6.8, payLink: "https://www.amazon.com/dp/1631740997?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "harmony-of-the-world": { status: "for-sale", formats: [ { label: "Paperback", price: 10.46, payLink: "https://www.amazon.com/dp/1606201425?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "misanthrope": { status: "for-sale", formats: [ { label: "Paperback", price: 8.33, payLink: "https://www.amazon.com/dp/0199540187?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "monadology": { status: "for-sale", formats: [ { label: "Paperback", price: 7.99, payLink: "https://www.amazon.com/dp/0486443108?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "nathan-the-wise": { status: "for-sale", formats: [ { label: "Paperback", price: 8, payLink: "https://www.amazon.com/dp/0486796760?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "nibelungenlied": { status: "for-sale", formats: [ { label: "Paperback", price: 17, payLink: "https://www.amazon.com/dp/0140441379?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "oration-on-the-dignity-of-man": { status: "for-sale", formats: [ { label: "Paperback", price: 9.99, payLink: "https://www.amazon.com/dp/0895267136?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "orlando-furioso": { status: "for-sale", formats: [ { label: "Paperback", price: 16.73, payLink: "https://www.amazon.com/dp/0199540381?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "persian-letters": { status: "for-sale", formats: [ { label: "Paperback", price: 13, payLink: "https://www.amazon.com/dp/0192806351?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "phedre": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Racine+Phedre&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "simplicissimus": { status: "for-sale", formats: [ { label: "Paperback", price: 18, payLink: "https://www.amazon.com/dp/0241309867?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "sorrows-of-young-werther": { status: "for-sale", formats: [ { label: "Paperback", price: 10.95, payLink: "https://www.amazon.com/dp/014044503X?tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "symposium": { status: "for-sale", formats: [ { label: "Paperback", price: 10, payLink: "https://www.amazon.com/dp/0140449272?tag=YOURTAG-20" } ], note: "Alexander Nehamas & Paul Woodruff" },
    "poetics": { status: "for-sale", formats: [ { label: "Paperback", price: 9.48, payLink: "https://www.amazon.com/dp/0140446362?tag=YOURTAG-20" } ], note: "Malcolm Heath" },
    "enchiridion": { status: "for-sale", formats: [ { label: "Paperback", price: 13.45, payLink: "https://www.amazon.com/dp/0140449469?tag=YOURTAG-20" } ], note: "Nicholas P. White" },
    "on-the-nature-of-things": { status: "for-sale", formats: [ { label: "Paperback", price: 11.48, payLink: "https://www.amazon.com/dp/0140447962?tag=YOURTAG-20" } ], note: "A. E. Stallings" },
    "beowulf": { status: "for-sale", formats: [ { label: "Paperback", price: 11, payLink: "https://www.amazon.com/dp/0140440704?tag=YOURTAG-20" } ], note: "Seamus Heaney" },
    "don-quixote": { status: "for-sale", formats: [ { label: "Paperback", price: 13.99, payLink: "https://www.amazon.com/dp/0142437239?tag=YOURTAG-20" } ], note: "Edith Grossman" },
    "wealth-of-nations": { status: "for-sale", formats: [ { label: "Paperback", price: 7.1, payLink: "https://www.amazon.com/dp/1614278814?tag=YOURTAG-20" } ], note: "Andrew Skinner" },
    "utopia": { status: "for-sale", formats: [ { label: "Paperback", price: 11.18, payLink: "https://www.amazon.com/dp/0140449108?tag=YOURTAG-20" } ], note: "Paul Turner" },
    "praise-of-folly": { status: "for-sale", formats: [ { label: "Paperback", price: 10.69, payLink: "https://www.amazon.com/dp/0691165645?tag=YOURTAG-20" } ], note: "Betty Radice" },
    "faust": { status: "for-sale", formats: [ { label: "Paperback", price: 10.09, payLink: "https://www.amazon.com/dp/0385031149?tag=YOURTAG-20" } ], note: "Walter Kaufmann" },
    "on-liberty": { status: "for-sale", formats: [ { label: "Paperback", price: 12.07, payLink: "https://www.amazon.com/dp/0199670803?tag=YOURTAG-20" } ], note: "John Stuart Mill" },
    "confessions-rousseau": { status: "for-sale", formats: [ { label: "Paperback", price: 9.49, payLink: "https://www.amazon.com/dp/014044033X?tag=YOURTAG-20" } ], note: "J. M. Cohen" },
    "spirit-of-the-laws": { status: "for-sale", formats: [ { label: "Paperback", price: 17.08, payLink: "https://www.amazon.com/dp/1573929492?tag=YOURTAG-20" } ], note: "Anne M. Cohler" },
    "ecclesiastical-history": { status: "for-sale", formats: [ { label: "Paperback", price: 24.95, payLink: "https://www.amazon.com/dp/1025648129?tag=YOURTAG-20" } ], note: "G. A. Williamson" },
    "consolation-of-philosophy": { status: "for-sale", formats: [ { label: "Paperback", price: 14.91, payLink: "https://www.amazon.com/dp/0140447806?tag=YOURTAG-20" } ], note: "Victor Watts" }
  },

  bundles: {}
};
