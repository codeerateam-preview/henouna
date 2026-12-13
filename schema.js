/* Generates the JSON-LD block for index.html from content.js.
   Run: node schema.js > /tmp/schema.html  then paste it in place of <!--JSONLD-->.
   Kept in the repo so the structured data always matches the menu. */
const DATA = require('./content.js');

const BASE = 'https://codeerateam-preview.github.io/henouna/';

const sections = DATA.menu.sections.map((section) => ({
  '@type': 'MenuSection',
  name: section.title.ar,
  alternateName: section.title.en,
  hasMenuItem: section.items.map((item) => {
    const node = {
      '@type': 'MenuItem',
      name: item.ar,
      alternateName: item.en,
      offers: { '@type': 'Offer', price: String(item.price), priceCurrency: 'EGP' }
    };
    if (item.note) node.description = item.note.ar;
    return node;
  })
}));

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  '@id': BASE + '#restaurant',
  name: DATA.meta.name.ar,
  alternateName: DATA.meta.name.en,
  url: BASE,
  image: BASE + 'img/hero.jpg',
  description: DATA.meta.heroSub.ar,
  servesCuisine: ['Egyptian', 'Egyptian country food'],
  telephone: DATA.contact.phoneIntl,
  email: DATA.contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: DATA.contact.address.ar,
    addressLocality: 'الجيزة',
    addressCountry: 'EG'
  },
  hasMap: DATA.contact.mapsUrl,
  openingHoursSpecification: DATA.hours.schedule.map((shift) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: shift.days.map((d) => ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d]),
    opens: shift.open,
    closes: shift.close
  })),
  acceptsReservations: false,
  priceRange: 'EGP 10–2750',
  currenciesAccepted: 'EGP',
  hasMenu: {
    '@type': 'Menu',
    name: 'المنيو',
    alternateName: 'Menu',
    url: BASE + '#menu',
    description: DATA.menu.tax.ar,
    hasMenuSection: sections
  }
};

process.stdout.write(
  '<script type="application/ld+json">\n' + JSON.stringify(schema, null, 2) + '\n</script>'
);
