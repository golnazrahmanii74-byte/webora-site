import { formatJournalDate } from "../i18n/format.js";

const baseProducts = [
  {
    id: "desert-link-earrings",
    slug: "desert-link-earrings",
    name: "Desert Link Earrings",
    collection: "The Sands Collection",
    price: 89,
    compareAt: 178,
    badge: "50% Sale",
    image: "/images/product-desert-link-earrings.jpg",
    tags: ["new", "sale", "bestseller"],
    metal: "18k Yellow Gold",
    weight: "6.2 g",
    description:
      "Hand-forged links, softened by the sun. Each earring is sculpted in solid 18k gold and left with a brushed finish, catching the light the way wind catches a dune.",
  },
  {
    id: "sand-bow-necklace",
    slug: "sand-bow-necklace",
    name: "Sand Bow Necklace",
    collection: "The Sands Collection",
    price: 145,
    compareAt: 290,
    badge: "50% Sale",
    image: "/images/product-sand-bow-necklace.jpg",
    tags: ["new", "sale", "bestseller"],
    metal: "18k Yellow Gold",
    weight: "3.8 g",
    description:
      "A ribbon of gold, tied once and left to rest. The Sand Bow sits close to the collarbone on a fine cable chain, quietly luminous against bare skin.",
  },
  {
    id: "gilded-hoops",
    slug: "gilded-hoops",
    name: "Gilded Hoops",
    collection: "The Dune Edit",
    price: 125,
    compareAt: 250,
    badge: "50% Sale",
    image: "/images/product-gilded-hoops.jpg",
    tags: ["bestseller", "sale"],
    metal: "18k Yellow Gold",
    weight: "9.4 g",
    description:
      "Our most-worn silhouette, reimagined in weight and warmth. A rounded, hollow-form hoop that moves with the wearer and glows in direct light.",
  },
  {
    id: "cold-rope-choker",
    slug: "cold-rope-choker",
    name: "Cold Rope Choker",
    collection: "The Sands Collection",
    price: 98,
    compareAt: 196,
    badge: "50% Sale",
    image: "/images/product-cold-rope-choker.jpg",
    tags: ["sale", "bestseller"],
    metal: "18k Yellow Gold",
    weight: "12.1 g",
    description:
      "A twisted rope of gold, worn high at the throat. Substantial in the hand, effortless on the body — an heirloom in the making.",
  },
  {
    id: "dune-signet-ring",
    slug: "dune-signet-ring",
    name: "Dune Signet Ring",
    collection: "The Dune Edit",
    price: 164,
    compareAt: null,
    badge: null,
    image: "/images/product-dune-signet-ring.jpg",
    tags: ["new", "bestseller"],
    metal: "18k Yellow Gold",
    weight: "8.7 g",
    description:
      "A smooth, unmarked face — the quietest kind of signature. Cast in solid gold and hand-polished until the surface holds light like still water.",
  },
  {
    id: "oasis-drop-earrings",
    slug: "oasis-drop-earrings",
    name: "Oasis Drop Earrings",
    collection: "The Dune Edit",
    price: 138,
    compareAt: null,
    badge: "New In",
    badgeNew: true,
    image: "/images/product-oasis-drop-earrings.jpg",
    tags: ["new"],
    metal: "18k Yellow Gold · Amber",
    weight: "4.3 g",
    description:
      "A single amber drop suspended in gold, catching warmth from every angle. Made to be worn from first light until the last.",
  },
];

const baseCollections = [
  {
    title: "Top Picks",
    caption: "The pieces our clients return for",
    filter: "bestseller",
    image: "/images/collection-top-picks.jpg",
  },
  {
    title: "New In",
    caption: "Just unearthed from the atelier",
    filter: "new",
    image: "/images/collection-new-in.jpg",
  },
  {
    title: "On Sale",
    caption: "Final pieces, final prices",
    filter: "sale",
    image: "/images/collection-on-sale.jpg",
  },
];

const baseFilters = [
  { id: "new", label: "New Arrivals" },
  { id: "bestseller", label: "Best Sellers" },
  { id: "sale", label: "On Sale" },
];

const baseJournal = [
  {
    category: "The Atelier",
    dateISO: "2026-12-12",
    title: "How a dune becomes a design",
    excerpt: "Inside the studio, every collection begins with a single walk across the sand.",
    body: "We sketch in the dunes at first light, then bring those curves back to the bench. A single chain can take three weeks — each link forged, soldered and finished by hand until the metal moves the way the sand does.",
    image: "/images/collection-new-in.jpg",
  },
  {
    category: "Styling",
    dateISO: "2026-11-28",
    title: "Layering gold in the high noon light",
    excerpt: "Three chains, one rule: let the metal find its own rhythm.",
    body: "Start with the shortest length at the collarbone, then step down by two inches. Keep every link a different weight, and let one piece stay unfinished — a little asymmetry is what makes the stack feel lived in.",
    image: "/images/editorial-dunes.jpg",
  },
  {
    category: "Craft",
    dateISO: "2026-11-09",
    title: "The quiet weight of solid gold",
    excerpt: "Why we refuse plating, and what that means for the pieces you keep.",
    body: "Plating is a promise that expires. Solid gold is heavier, quieter and slower to make — and it is the only way a piece can be repaired, resized and worn for decades without losing its colour.",
    image: "/images/editorial-atelier.jpg",
  },
];

const baseFaqs = [
  {
    question: "What is the difference between your collections?",
    answer:
      "The Sands Collection is our signature line of hand-forged chains and links. The Dune Edit is a smaller, seasonal release of sculptural pieces — often one-off, always in limited quantity.",
  },
  {
    question: "Is your gold solid or plated?",
    answer:
      "Every piece is solid 18k gold. We do not use plating, vermeil or gold fill, so the colour will not wear away with time.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Orders over $150 ship free worldwide. Domestic orders arrive within 2–4 business days; international orders within 5–9 business days, fully insured and tracked.",
  },
  {
    question: "Can I return or exchange a piece?",
    answer:
      "Yes — unworn pieces can be returned within 30 days of delivery for a full refund or exchange. Made-to-order and engraved pieces are final sale.",
  },
  {
    question: "Do you offer resizing or repairs?",
    answer:
      "We do. Complimentary resizing is offered within the first year, and our atelier repairs any Desert Sands piece for the life of the jewellery.",
  },
];

const baseGallery = [
  { image: "/images/editorial-dunes.jpg", caption: "Golden hour, Mojave" },
  { image: "/images/collection-top-picks.jpg", caption: "Stacked, never matched" },
  { image: "/images/editorial-atelier.jpg", caption: "Inside the atelier" },
  { image: "/images/collection-on-sale.jpg", caption: "The Dune Edit" },
];

export function getProducts() {
  return baseProducts.map((product) => ({ ...product }));
}

export function getCollections() {
  return baseCollections.map((collection) => ({ ...collection }));
}

export function getFilters() {
  return baseFilters.map((filter) => ({ ...filter }));
}

export function getJournal() {
  return baseJournal.map(({ dateISO, ...post }) => ({
    ...post,
    date: formatJournalDate(dateISO),
  }));
}

export function getFaqs() {
  return baseFaqs.map((faq) => ({ ...faq }));
}

export function getGallery() {
  return baseGallery.map((item) => ({ ...item }));
}
