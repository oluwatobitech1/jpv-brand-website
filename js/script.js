// ==========================================================
// MOBILE TAP FIX
// ==========================================================
// iOS Safari requires two taps on any link/button that has a CSS
// :hover style but no JS click handler attached: the first tap only
// triggers :hover, the second actually activates it. Registering an
// empty touchstart listener tricks iOS into skipping that behavior,
// so every link and button responds to a single tap, site-wide.
document.addEventListener('touchstart', function () {}, { passive: true });

// ==========================================================
// SITE SEARCH
// ==========================================================
// A small hand-built index of every major section across all 8 pages.
// Purely client-side (substring match against title/keywords) - no
// server needed. Add a new {title, url, keywords, meta} entry here
// whenever you add a new page or section you want searchable.
const searchIndex = [
  {"title": "Home", "url": "index.html", "meta": "Home", "keywords": "jpv brand manufacturing excellence global reach wholesale procurement property development"},
  {"title": "Our Story", "url": "index.html#about", "meta": "About Us", "keywords": "about us our story established 2000 property development construction heritage"},
  {"title": "Our Business Divisions", "url": "index.html#divisions", "meta": "Home / Divisions", "keywords": "business divisions manufacturing wholesale distribution global procurement oem private labelling international trade logistics property"},
  {"title": "Explore Our Product Range", "url": "products.html", "meta": "Products", "keywords": "products wholesale supply distribution range catalogue quote"},
  {"title": "Manufacturing", "url": "manufacturing.html", "meta": "Manufacturing", "keywords": "manufacturing product development quality packaging production wholesalers distributors retailers"},
  {"title": "OEM & Private Labelling", "url": "manufacturing.html#oem", "meta": "Manufacturing", "keywords": "oem private label custom branded packaging"},
  {"title": "Global Procurement & International Trade", "url": "global-procurement.html", "meta": "Global Procurement", "keywords": "procurement sourcing supplier coordination quality control bulk purchasing international shipping"},
  {"title": "Machinery & Spare Parts", "url": "global-procurement.html#categories", "meta": "Global Procurement", "keywords": "heavy machinery excavators loaders cranes spare parts building materials auto parts uae china africa"},
  {"title": "Machinery & Truck Shipments", "url": "global-procurement.html#machinery-shipments", "meta": "Global Procurement", "keywords": "truck shipments dump trucks tractors graders compactors export dubai"},
  {"title": "International Shipping & Logistics", "url": "global-procurement.html#logistics", "meta": "Global Procurement", "keywords": "shipping logistics export coordination containers"},
  {"title": "Property Development", "url": "property-development.html", "meta": "Property Development", "keywords": "property development residential commercial portfolio construction"},
  {"title": "Property Development: Africa projects", "url": "property-development.html#africa", "meta": "Property Development / Africa", "keywords": "africa lagos nigeria projects jp estate palms court"},
  {"title": "Property Development: Middle East projects", "url": "property-development.html#middle-east", "meta": "Property Development / Middle East", "keywords": "middle east dubai uae projects fit-out commercial offices"},
  {"title": "JP Estate (Sangotedo, Lagos)", "url": "property-development.html#jp-estate", "meta": "Africa Projects", "keywords": "jp estate sangotedo lagos completed march 2024 football pitch basketball court gym"},
  {"title": "Palms Court Estate (Ajah, Lagos)", "url": "property-development.html#palms-court", "meta": "Africa Projects", "keywords": "palms court estate ajah lagos swimming pool tennis court q4 2026"},
  {"title": "6 Bedroom Detached House (Sangotedo)", "url": "property-development.html#six-bedroom", "meta": "Africa Projects", "keywords": "6 bedroom detached house sangotedo lagos almost there"},
  {"title": "8 Bedroom Detached House (Alatushe)", "url": "property-development.html#eight-bedroom", "meta": "Africa Projects", "keywords": "8 bedroom detached house alatushe lagos under construction 2026"},
  {"title": "Ovilio Warehouse (Dubai)", "url": "property-development.html#ovilio-warehouse", "meta": "Middle East Projects", "keywords": "ovilio warehouse commercial offices north tower dubai project cost management"},
  {"title": "PCI Gym (Dubai)", "url": "property-development.html#pci-gym", "meta": "Middle East Projects", "keywords": "pci gym redesign design district dubai"},
  {"title": "Khaleej Travel (Dubai)", "url": "property-development.html#khaleej-travel", "meta": "Middle East Projects", "keywords": "khaleej travel bur dubai commercial offices"},
  {"title": "KCA Al-Neeb (Dubai)", "url": "property-development.html#kca-al-neeb", "meta": "Middle East Projects", "keywords": "kca al neeb business bay commercial offices"},
  {"title": "Siteway Core (Dubai)", "url": "property-development.html#siteway-core", "meta": "Middle East Projects", "keywords": "siteway core innovation hub design construction"},
  {"title": "DCI Interiors (Dubai)", "url": "property-development.html#dci-interiors", "meta": "Middle East Projects", "keywords": "dci interiors restaurant redesign jbr beach"},
  {"title": "Our Brands & Businesses", "url": "our-brands.html", "meta": "Our Brands", "keywords": "brands jpv brand jplux uk jpv auto spare parts trading jp views suites jp estate"},
  {"title": "JPLUX UK", "url": "jplux-uk.html", "meta": "JPLUX UK", "keywords": "jplux uk quality products residential commercial everyday distributor"},
  {"title": "Become a Distributor", "url": "contact.html?enquiry=distribution#message-form", "meta": "Contact", "keywords": "distributor distribution opportunities jplux"},
  {"title": "Request a Quote", "url": "contact.html?enquiry=wholesale#message-form", "meta": "Contact", "keywords": "quote wholesale request pricing bulk"},
  {"title": "Brochure", "url": "brochure.html", "meta": "Download", "keywords": "brochure pdf download floor plans jp estate amenities certified"},
  {"title": "Partner With Us", "url": "contact.html#message-form", "meta": "Contact", "keywords": "contact enquiry partner whatsapp email form"},
  {"title": "Offices & Contact Details", "url": "contact.html#details", "meta": "Contact", "keywords": "address business bay dubai office hours phone email iris bay tower whatsapp lagos"},
  {"title": "Map & Location", "url": "contact.html#map", "meta": "Contact", "keywords": "map location directions dubai business bay"},
  {"title": "Kitchen Sinks & Sanitary Ware", "url": "products.html#kitchen-sinks-sanitary", "meta": "Products", "keywords": "sink tissue holder shower set mixer sanitary bathroom"},
  {"title": "Fans & Cooling Solutions", "url": "products.html#fans-cooling", "meta": "Products", "keywords": "fans cooling air"},
  {"title": "Water Pumps", "url": "products.html#water-pumps", "meta": "Products", "keywords": "water pump pumps"},
  {"title": "Solar & Renewable Energy", "url": "products.html#solar-renewable", "meta": "Products", "keywords": "solar street light torch power bank renewable"},
  {"title": "Lighting & Electrical", "url": "products.html#lighting-electrical", "meta": "Products", "keywords": "track light rail ring light spot panel switch socket tv socket extension cable electrical"},
  {"title": "Electronics & Accessories", "url": "products.html#electronics-accessories", "meta": "Products", "keywords": "keychain torch multi-function torch adaptor plug accessories"},
  {"title": "Security & Surveillance", "url": "products.html#security-surveillance", "meta": "Products", "keywords": "security cameras indoor camera solar camera cctv"},
  {"title": "Plumbing & Building Supplies", "url": "products.html#plumbing-building", "meta": "Products", "keywords": "kitchen faucet tap plumbing building supplies"},
  {"title": "Blog", "url": "blog.html", "meta": "Blog", "keywords": "blog news articles updates insights"},
  {"title": "Inside Palms Court Estate: Our Latest Build in Ajah, Lagos", "url": "blog-palms-court-estate.html", "meta": "Blog", "keywords": "palms court estate ajah lagos"},
  {"title": "What to Expect When Importing Machinery from the UAE", "url": "blog-machinery-import-guide.html", "meta": "Blog", "keywords": "importing machinery uae shipping documentation"},
  {"title": "How Our Bulk Order Request Tool Actually Works", "url": "blog-bulk-order-tool.html", "meta": "Blog", "keywords": "bulk order tool"}
];

const searchToggle = document.getElementById('searchToggle');
const searchPanel = document.getElementById('searchPanel');
const searchInput = document.getElementById('siteSearchInput');
const searchClose = document.getElementById('searchClose');
const searchResults = document.getElementById('searchResults');

function openSearch() {
  if (!searchPanel) return;
  searchPanel.classList.add('open');
  searchToggle.setAttribute('aria-expanded', 'true');
  searchToggle.classList.add('active');
  searchResults.innerHTML = '<p class="search-hint">Try "excavators", "JP Estate", "headphones", "contact"...</p>';
  setTimeout(() => searchInput.focus(), 50);
}

function closeSearch() {
  if (!searchPanel) return;
  searchPanel.classList.remove('open');
  searchToggle.setAttribute('aria-expanded', 'false');
  searchToggle.classList.remove('active');
  searchInput.value = '';
  searchResults.innerHTML = '';
}

function runSearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    searchResults.innerHTML = '<p class="search-hint">Try "excavators", "JP Estate", "headphones", "contact"...</p>';
    return;
  }
  const matches = searchIndex.filter(item =>
    item.title.toLowerCase().includes(q) || item.keywords.toLowerCase().includes(q)
  ).slice(0, 10);

  if (matches.length === 0) {
    searchResults.innerHTML = `<p class="search-empty">No results for "${query}". Try a different word, or check the nav for Exports, Products, Middle East, Africa, or Contact.</p>`;
    return;
  }

  searchResults.innerHTML = matches.map(item => `
    <a class="search-result-item" href="${item.url}">
      <span class="search-result-title">${item.title}</span>
      <div class="search-result-meta">${item.meta}</div>
    </a>
  `).join('');
}

if (searchToggle && searchPanel) {
  searchToggle.addEventListener('click', () => {
    const isOpen = searchPanel.classList.contains('open');
    isOpen ? closeSearch() : openSearch();
  });

  searchClose.addEventListener('click', closeSearch);

  searchInput.addEventListener('input', (e) => runSearch(e.target.value));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchPanel.classList.contains('open')) {
      closeSearch();
    }
  });

  document.addEventListener('click', (e) => {
    if (
      searchPanel.classList.contains('open') &&
      !searchPanel.contains(e.target) &&
      !searchToggle.contains(e.target)
    ) {
      closeSearch();
    }
  });
}

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu after tapping a link (mobile)
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/*
 * All forms on this site (subscribe, feedback, contact, Europe notify) use
 * a plain HTML `mailto:` action - no backend required. When someone submits
 * one, their own email app opens with a pre-filled message addressed to
 * contact@jpvbrand.com, and THEY choose to hit send from their own inbox.
 *
 * This is the simplest option with no server, but two things to know:
 * - It only works if the visitor has an email app configured on their
 *   device/browser (many phones do by default; some desktop browsers don't).
 * - The message is not actually sent until the visitor clicks "send" in
 *   their own email client - this page cannot send it for them.
 *
 * For a form that sends immediately without relying on the visitor's own
 * email app, swap the action="mailto:..." on each <form> for an endpoint
 * from a service like Formspree, Web3Forms, or your own backend, and this
 * status-note logic will still work unchanged.
 */
function wireMailtoForm(formId, noteId, message) {
  const form = document.getElementById(formId);
  const note = document.getElementById(noteId);
  if (!form) return;

  form.addEventListener('submit', () => {
    // Let the native mailto submission proceed (no preventDefault) -
    // just let the visitor know what's about to happen.
    if (note) {
      note.textContent = message;
    }
    // Some browsers stay on the page after a mailto submit, so reset
    // the form shortly after for a clean slate.
    setTimeout(() => form.reset(), 300);
  });
}

wireMailtoForm(
  'subscribeForm',
  'formNote',
  'Opening your email app so you can send this to contact@jpvbrand.com...'
);

wireMailtoForm(
  'feedbackForm',
  'feedbackNote',
  'Opening your email app so you can send this to contact@jpvbrand.com...'
);

wireMailtoForm(
  'europeForm',
  'europeNote',
  'Opening your email app so you can send this to contact@jpvbrand.com...'
);

wireMailtoForm(
  'contactForm',
  'contactNote',
  'Opening your email app so you can send this to contact@jpvbrand.com...'
);
