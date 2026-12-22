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
        { label: "Paperback", price: 12, payLink: "https://www.amazon.com/dp/0140444211?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Sinclair/Saunders"
    },
    "peloponnesian-war": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 19, payLink: "https://www.amazon.com/dp/0684828154?tag=YOURTAG-20" },
        { label: "Hardcover", price: 46, payLink: "https://www.amazon.com/dp/1416590870?tag=YOURTAG-20" }
      ],
      note: "The Landmark Thucydides · Strassler edition with maps"
    },
    "confessions": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 16, payLink: "https://www.amazon.com/dp/0375700218?tag=YOURTAG-20" },
        { label: "Hardcover", price: 28, payLink: "https://www.amazon.com/dp/1565484681?tag=YOURTAG-20" }
      ],
      note: "Maria Boulding translation — widely regarded as the best modern English version"
    },
    "summa": {
      status: "for-sale",
      formats: [
        { label: "Complete set (Latin-English)", price: 480, payLink: "https://www.amazon.com/dp/1623400147?tag=YOURTAG-20" }
      ],
      note: "Aquinas Institute Opera Omnia · multi-volume leather-bound set"
    },
    "comedy": {
      status: "for-sale",
      formats: [
        { label: "Paperback (Inferno)", price: 16, payLink: "https://www.amazon.com/dp/0812970063?tag=YOURTAG-20" },
        { label: "Paperback (Purgatorio)", price: 16, payLink: "https://www.amazon.com/dp/0812972120?tag=YOURTAG-20" },
        { label: "Paperback (Paradiso)", price: 16, payLink: "https://www.amazon.com/dp/0812977262?tag=YOURTAG-20" }
      ],
      note: "Anthony Esolen verse translation · Modern Library (three volumes)"
    },
    "elements": {
      status: "for-sale",
      formats: [
        { label: "Hardcover", price: 34, payLink: "https://www.amazon.com/dp/1888009195?tag=YOURTAG-20" },
        { label: "Paperback", price: 20, payLink: "https://www.amazon.com/dp/1888009187?tag=YOURTAG-20" }
      ],
      note: "Green Lion Press · complete Elements in one volume (Heath translation)"
    },
    "principia": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 25, payLink: "https://www.amazon.com/dp/0520290747?tag=YOURTAG-20" }
      ],
      note: "University of California Press · Cohen/Whitman authoritative translation"
    },

    /* ========== Ancient Greece ========== */
    "iliad": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 16, payLink: "https://www.amazon.com/dp/0140275363?tag=YOURTAG-20" },
        { label: "Hardcover", price: 35, payLink: "https://www.amazon.com/dp/0670034312?tag=YOURTAG-20" }
      ],
      note: "Penguin / Viking · Robert Fagles translation"
    },
    "odyssey": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 16, payLink: "https://www.amazon.com/dp/0140268863?tag=YOURTAG-20" },
        { label: "Hardcover", price: 35, payLink: "https://www.amazon.com/dp/0670884783?tag=YOURTAG-20" }
      ],
      note: "Penguin / Viking · Robert Fagles translation"
    },
    "nicomachean-ethics": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 15, payLink: "https://www.amazon.com/dp/0872204642?tag=YOURTAG-20" },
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
        { label: "Paperback", price: 16, payLink: "https://www.amazon.com/dp/0143105132?tag=YOURTAG-20" },
        { label: "Hardcover", price: 40, payLink: "https://www.amazon.com/dp/0670038032?tag=YOURTAG-20" }
      ],
      note: "Penguin / Viking · Robert Fagles translation"
    },
    "metamorphoses": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 15, payLink: "https://www.amazon.com/dp/014044789X?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · David Raeburn verse translation"
    },
    "meditations": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 12, payLink: "https://www.amazon.com/dp/0812968255?tag=YOURTAG-20" }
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
        { label: "Paperback", price: 22, payLink: "https://www.amazon.com/dp/0140448942?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Henry Bettenson translation"
    },
    "twelve-caesars": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 14, payLink: "https://www.amazon.com/dp/0140455167?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Suetonius"
    },
    "annals": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 16, payLink: "https://www.amazon.com/dp/0140440607?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Tacitus"
    },

    /* ========== Early & Medieval Church ========== */
    "on-the-incarnation": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 14, payLink: "https://www.amazon.com/dp/0881414271?tag=YOURTAG-20" }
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
        { label: "Paperback", price: 14, payLink: "https://www.amazon.com/dp/0872205657?tag=YOURTAG-20" }
      ],
      note: "Hackett · Anselm of Canterbury"
    },
    "revelations-of-divine-love": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 15, payLink: "https://www.amazon.com/dp/0140446737?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Julian of Norwich"
    },

    /* ========== Renaissance ========== */
    "prince": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 10, payLink: "https://www.amazon.com/dp/0140449159?tag=YOURTAG-20" }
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
        { label: "Paperback", price: 16, payLink: "https://www.amazon.com/dp/0140444602?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Vasari (selected lives)"
    },
    "decameron": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 16, payLink: "https://www.amazon.com/dp/0140449302?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Boccaccio"
    },
    "book-of-the-courtier": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 15, payLink: "https://www.amazon.com/dp/0140441921?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Castiglione"
    },

    /* ========== Britain ========== */
    "canterbury-tales": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 14, payLink: "https://www.amazon.com/dp/0140424385?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Chaucer"
    },
    "paradise-lost": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 12, payLink: "https://www.amazon.com/dp/0140424393?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · John Milton"
    },
    "pilgrims-progress": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 12, payLink: "https://www.amazon.com/dp/0141439718?tag=YOURTAG-20" }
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
        { label: "Paperback", price: 10, payLink: "https://www.amazon.com/dp/074347712X?tag=YOURTAG-20" }
      ],
      note: "Folger Shakespeare Library edition"
    },
    "on-the-origin-of-species": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 14, payLink: "https://www.amazon.com/dp/0140439129?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Charles Darwin"
    },

    /* ========== France ========== */
    "discourse-on-method": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 12, payLink: "https://www.amazon.com/dp/0872204227?tag=YOURTAG-20" }
      ],
      note: "Hackett · René Descartes"
    },
    "pensees": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 14, payLink: "https://www.amazon.com/dp/0140446451?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Blaise Pascal"
    },
    "candide": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 10, payLink: "https://www.amazon.com/dp/0140455108?tag=YOURTAG-20" }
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
        { label: "Paperback", price: 16, payLink: "https://www.amazon.com/dp/0679734503?tag=YOURTAG-20" },
        { label: "Hardcover", price: 28, payLink: "https://www.amazon.com/dp/0679420290?tag=YOURTAG-20" }
      ],
      note: "Vintage / Everyman · Pevear & Volokhonsky translation"
    },
    "brothers-karamazov": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 18, payLink: "https://www.amazon.com/dp/0374528373?tag=YOURTAG-20" },
        { label: "Hardcover", price: 32, payLink: "https://www.amazon.com/dp/0374119163?tag=YOURTAG-20" }
      ],
      note: "Farrar, Straus and Giroux · Pevear & Volokhonsky"
    },
    "war-and-peace": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 20, payLink: "https://www.amazon.com/dp/1400079985?tag=YOURTAG-20" },
        { label: "Hardcover", price: 40, payLink: "https://www.amazon.com/dp/0307266931?tag=YOURTAG-20" }
      ],
      note: "Vintage / Knopf · Pevear & Volokhonsky translation"
    },
    "anna-karenina": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 16, payLink: "https://www.amazon.com/dp/0143035002?tag=YOURTAG-20" },
        { label: "Hardcover", price: 30, payLink: "https://www.amazon.com/dp/067003469X?tag=YOURTAG-20" }
      ],
      note: "Penguin / Viking · Pevear & Volokhonsky"
    },
    "dead-souls": {
      status: "for-sale",
      formats: [
        { label: "Paperback", price: 14, payLink: "https://www.amazon.com/dp/0140448071?tag=YOURTAG-20" }
      ],
      note: "Penguin Classics · Gogol"
    },
    "canzoniere": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Canzoniere+Petrarch&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "cherry-orchard": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=The+Cherry+Orchard+Chekhov&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "didache": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=The+Didache&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "eugene-onegin": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Eugene+Onegin+Pushkin&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "fathers-and-sons": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Fathers+and+Sons+Turgenev&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "first-apology": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Justin+Martyr+First+Apology&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "harmony-of-the-world": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Kepler+Harmony+of+the+World&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "misanthrope": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Moliere+The+Misanthrope&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "monadology": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Leibniz+Monadology&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "nathan-the-wise": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Lessing+Nathan+the+Wise&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "nibelungenlied": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=The+Nibelungenlied&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "oration-on-the-dignity-of-man": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Pico+Oration+on+the+Dignity+of+Man&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "orlando-furioso": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Orlando+Furioso+Ariosto&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "persian-letters": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Montesquieu+Persian+Letters&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "phedre": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Racine+Phedre&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "simplicissimus": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Simplicissimus+Grimmelshausen&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" },
    "sorrows-of-young-werther": { status: "for-sale", formats: [ { label: "Find edition", price: 14, payLink: "https://www.amazon.com/s?k=Goethe+Sorrows+of+Young+Werther&tag=YOURTAG-20" } ], note: "Search the recommended edition on Amazon" }
  },

    "symposium": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=Symposium+Plato&tag=YOURTAG-20" } ], note: "Alexander Nehamas & Paul Woodruff" },
    "poetics": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=Poetics+Aristotle&tag=YOURTAG-20" } ], note: "Malcolm Heath" },
    "enchiridion": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=Enchiridion+Epictetus&tag=YOURTAG-20" } ], note: "Nicholas P. White" },
    "on-the-nature-of-things": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=On+the+Nature+of+Things+Lucretius&tag=YOURTAG-20" } ], note: "A. E. Stallings" },
    "beowulf": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=Beowulf+Anonymous&tag=YOURTAG-20" } ], note: "Seamus Heaney" },
    "don-quixote": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=Don+Quixote+Cervantes&tag=YOURTAG-20" } ], note: "Edith Grossman" },
    "wealth-of-nations": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=The+Wealth+of+Nations+Smith&tag=YOURTAG-20" } ], note: "Andrew Skinner" },
    "utopia": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=Utopia+More&tag=YOURTAG-20" } ], note: "Paul Turner" },
    "praise-of-folly": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=The+Praise+of+Folly+Erasmus&tag=YOURTAG-20" } ], note: "Betty Radice" },
    "faust": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=Faust+Goethe&tag=YOURTAG-20" } ], note: "Walter Kaufmann" },
    "on-liberty": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=On+Liberty+Mill&tag=YOURTAG-20" } ], note: "John Stuart Mill" },
    "confessions-rousseau": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=Confessions+Rousseau&tag=YOURTAG-20" } ], note: "J. M. Cohen" },
    "spirit-of-the-laws": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=The+Spirit+of+the+Laws+Montesquieu&tag=YOURTAG-20" } ], note: "Anne M. Cohler" },
    "ecclesiastical-history": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=Ecclesiastical+History+Caesarea&tag=YOURTAG-20" } ], note: "G. A. Williamson" },
    "consolation-of-philosophy": { status: "for-sale", formats: [ { label: "Find edition", price: 15, payLink: "https://www.amazon.com/s?k=The+Consolation+of+Philosophy+Boethius&tag=YOURTAG-20" } ], note: "Victor Watts" },
  bundles: {}
};
