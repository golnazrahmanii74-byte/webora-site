import { formatJournalDate } from "../i18n/format.js";

const pick = (value, lang) => value[lang] ?? value.en;

const baseProducts = [
  {
    id: "desert-link-earrings",
    slug: "desert-link-earrings",
    name: { en: "Desert Link Earrings", fa: "گوشواره حلقه‌ای کویر" },
    collection: { en: "The Sands Collection", fa: "مجموعهٔ شن‌های کویر" },
    price: 89,
    compareAt: 178,
    badge: { en: "50% Sale", fa: "۵۰٪ تخفیف" },
    image: "/images/product-desert-link-earrings.jpg",
    tags: ["new", "sale", "bestseller"],
    metal: { en: "18k Yellow Gold", fa: "طلای زرد ۱۸ عیار" },
    weight: { en: "6.2 g", fa: "۶٫۲ گرم" },
    description: {
      en: "Hand-forged links, softened by the sun. Each earring is sculpted in solid 18k gold and left with a brushed finish, catching the light the way wind catches a dune.",
      fa: "حلقه‌های دست‌ساز که آفتاب نرمشان کرده است. هر گوشواره از طلای جامد ۱۸ عیار شکل گرفته و با پرداخت برساژ رها شده تا نور را همان‌گونه بگیرد که باد، تپه‌های شن را.",
    },
  },
  {
    id: "sand-bow-necklace",
    slug: "sand-bow-necklace",
    name: { en: "Sand Bow Necklace", fa: "گردنبند پاپیون شن" },
    collection: { en: "The Sands Collection", fa: "مجموعهٔ شن‌های کویر" },
    price: 145,
    compareAt: 290,
    badge: { en: "50% Sale", fa: "۵۰٪ تخفیف" },
    image: "/images/product-sand-bow-necklace.jpg",
    tags: ["new", "sale", "bestseller"],
    metal: { en: "18k Yellow Gold", fa: "طلای زرد ۱۸ عیار" },
    weight: { en: "3.8 g", fa: "۳٫۸ گرم" },
    description: {
      en: "A ribbon of gold, tied once and left to rest. The Sand Bow sits close to the collarbone on a fine cable chain, quietly luminous against bare skin.",
      fa: "پاپیونی از طلا، یک بار گره خورده و رها شده. گردنبند پاپیون شن نزدیک استخوان ترقوه می‌نشیند؛ بر زنجیری ظریف، با درخششی آرام روی پوست.",
    },
  },
  {
    id: "gilded-hoops",
    slug: "gilded-hoops",
    name: { en: "Gilded Hoops", fa: "حلقه‌های زرین" },
    collection: { en: "The Dune Edit", fa: "گزیدهٔ تپه‌ها" },
    price: 125,
    compareAt: 250,
    badge: { en: "50% Sale", fa: "۵۰٪ تخفیف" },
    image: "/images/product-gilded-hoops.jpg",
    tags: ["bestseller", "sale"],
    metal: { en: "18k Yellow Gold", fa: "طلای زرد ۱۸ عیار" },
    weight: { en: "9.4 g", fa: "۹٫۴ گرم" },
    description: {
      en: "Our most-worn silhouette, reimagined in weight and warmth. A rounded, hollow-form hoop that moves with the wearer and glows in direct light.",
      fa: "محبوب‌ترین فرم ما، بازآفریده‌شده در وزن و گرمای تازه. حلقه‌ای گرد و توخالی که با حرکت‌کننده‌اش همراه می‌شود و در نور مستقیم می‌درخشد.",
    },
  },
  {
    id: "cold-rope-choker",
    slug: "cold-rope-choker",
    name: { en: "Cold Rope Choker", fa: "چوکر طناب طلایی" },
    collection: { en: "The Sands Collection", fa: "مجموعهٔ شن‌های کویر" },
    price: 98,
    compareAt: 196,
    badge: { en: "50% Sale", fa: "۵۰٪ تخفیف" },
    image: "/images/product-cold-rope-choker.jpg",
    tags: ["sale", "bestseller"],
    metal: { en: "18k Yellow Gold", fa: "طلای زرد ۱۸ عیار" },
    weight: { en: "12.1 g", fa: "۱۲٫۱ گرم" },
    description: {
      en: "A twisted rope of gold, worn high at the throat. Substantial in the hand, effortless on the body — an heirloom in the making.",
      fa: "طنابی پیچ‌خورده از طلا، بلند بسته‌شده دور گردن. سنگین در دست و راحت بر تن — میراثی در حال شکل‌گرفتن.",
    },
  },
  {
    id: "dune-signet-ring",
    slug: "dune-signet-ring",
    name: { en: "Dune Signet Ring", fa: "انگشتر مهر تپه" },
    collection: { en: "The Dune Edit", fa: "گزیدهٔ تپه‌ها" },
    price: 164,
    compareAt: null,
    badge: null,
    image: "/images/product-dune-signet-ring.jpg",
    tags: ["new", "bestseller"],
    metal: { en: "18k Yellow Gold", fa: "طلای زرد ۱۸ عیار" },
    weight: { en: "8.7 g", fa: "۸٫۷ گرم" },
    description: {
      en: "A smooth, unmarked face — the quietest kind of signature. Cast in solid gold and hand-polished until the surface holds light like still water.",
      fa: "سطحی صاف و بی‌نشان — آرام‌ترین نوع امضا. از طلای جامد ریخته‌گری شده و دست‌مالی شده تا سطحش نور را مثل آب آرام نگه دارد.",
    },
  },
  {
    id: "oasis-drop-earrings",
    slug: "oasis-drop-earrings",
    name: { en: "Oasis Drop Earrings", fa: "گوشواره آویز واحه" },
    collection: { en: "The Dune Edit", fa: "گزیدهٔ تپه‌ها" },
    price: 138,
    compareAt: null,
    badge: { en: "New In", fa: "تازه رسیده" },
    badgeNew: true,
    image: "/images/product-oasis-drop-earrings.jpg",
    tags: ["new"],
    metal: { en: "18k Yellow Gold · Amber", fa: "طلای زرد ۱۸ عیار · کهربا" },
    weight: { en: "4.3 g", fa: "۴٫۳ گرم" },
    description: {
      en: "A single amber drop suspended in gold, catching warmth from every angle. Made to be worn from first light until the last.",
      fa: "قطره‌ای کهربایی که در طلا معلق است و از هر زاویه گرما می‌گیرد. ساخته شده برای همراهی از نخستین نور صبح تا آخرین نور روز.",
    },
  },
];

const baseCollections = [
  {
    title: { en: "Top Picks", fa: "منتخب‌ها" },
    caption: { en: "The pieces our clients return for", fa: "قطعه‌هایی که مشتریان ما دوباره برایشان بازمی‌گردند" },
    filter: "bestseller",
    image: "/images/collection-top-picks.jpg",
  },
  {
    title: { en: "New In", fa: "تازه‌ها" },
    caption: { en: "Just unearthed from the atelier", fa: "تازه از کارگاه بیرون آمده" },
    filter: "new",
    image: "/images/collection-new-in.jpg",
  },
  {
    title: { en: "On Sale", fa: "تخفیف‌دار" },
    caption: { en: "Final pieces, final prices", fa: "آخرین قطعه‌ها، آخرین قیمت‌ها" },
    filter: "sale",
    image: "/images/collection-on-sale.jpg",
  },
];

const baseFilters = [
  { id: "new", label: { en: "New Arrivals", fa: "جدیدترین‌ها" } },
  { id: "bestseller", label: { en: "Best Sellers", fa: "پرفروش‌ترین‌ها" } },
  { id: "sale", label: { en: "On Sale", fa: "تخفیف‌دار" } },
];

const baseJournal = [
  {
    category: { en: "The Atelier", fa: "کارگاه" },
    dateISO: "2026-12-12",
    title: { en: "How a dune becomes a design", fa: "چگونه یک تپهٔ شنی به طرح تبدیل می‌شود" },
    excerpt: {
      en: "Inside the studio, every collection begins with a single walk across the sand.",
      fa: "در استودیو، هر مجموعه با یک قدم‌زدن ساده بر شن‌ها آغاز می‌شود.",
    },
    body: {
      en: "We sketch in the dunes at first light, then bring those curves back to the bench. A single chain can take three weeks — each link forged, soldered and finished by hand until the metal moves the way the sand does.",
      fa: "ما در نخستین نور صبح در تپه‌های شنی طرح می‌زنیم و سپس آن انحناها را به میز کار می‌آوریم. یک زنجیر ممکن است سه هفته طول بکشد — هر حلقه با دست شکل می‌گیرد، جوش داده می‌شود و پرداخت می‌شود تا فلز همان‌گونه حرکت کند که شن‌ها.",
    },
    image: "/images/collection-new-in.jpg",
  },
  {
    category: { en: "Styling", fa: "استایل" },
    dateISO: "2026-11-28",
    title: { en: "Layering gold in the high noon light", fa: "لایه‌چینی طلا در نور ظهر" },
    excerpt: {
      en: "Three chains, one rule: let the metal find its own rhythm.",
      fa: "سه زنجیر، یک قانون: بگذارید فلز ریتم خودش را پیدا کند.",
    },
    body: {
      en: "Start with the shortest length at the collarbone, then step down by two inches. Keep every link a different weight, and let one piece stay unfinished — a little asymmetry is what makes the stack feel lived in.",
      fa: "با کوتاه‌ترین زنجیر روی استخوان ترقوه شروع کنید، سپس هر زنجیر را دو بند پایین‌تر بیاورید. وزن هر حلقه را متفاوت نگه دارید و بگذارید یک قطعه ناتمام بماند — کمی ناهم‌قرینگی همان چیزی است که به مجموعه حس زندگی می‌دهد.",
    },
    image: "/images/editorial-dunes.jpg",
  },
  {
    category: { en: "Craft", fa: "هنر دست" },
    dateISO: "2026-11-09",
    title: { en: "The quiet weight of solid gold", fa: "سنگینی آرام طلای جامد" },
    excerpt: {
      en: "Why we refuse plating, and what that means for the pieces you keep.",
      fa: "چرا روکش را نمی‌پذیریم و این برای قطعه‌هایی که نگه می‌دارید چه معنایی دارد.",
    },
    body: {
      en: "Plating is a promise that expires. Solid gold is heavier, quieter and slower to make — and it is the only way a piece can be repaired, resized and worn for decades without losing its colour.",
      fa: "روکش وعده‌ای است که تاریخ انقضا دارد. طلای جامد سنگین‌تر، آرام‌تر و کندتر ساخته می‌شود — و تنها راهی است که یک قطعه می‌تواند تعمیر، تغییر اندازه و دهه‌ها پوشیده شود بدون آنکه رنگش را از دست بدهد.",
    },
    image: "/images/editorial-atelier.jpg",
  },
];

const baseFaqs = [
  {
    question: {
      en: "What is the difference between your collections?",
      fa: "تفاوت مجموعه‌های شما چیست؟",
    },
    answer: {
      en: "The Sands Collection is our signature line of hand-forged chains and links. The Dune Edit is a smaller, seasonal release of sculptural pieces — often one-off, always in limited quantity.",
      fa: "مجموعهٔ شن‌های کویر خط امضای ما از زنجیرها و حلقه‌های دست‌ساز است. گزیدهٔ تپه‌ها نسخه‌ای کوچک‌تر و فصلی از قطعه‌های مجسمه‌ای است — اغلب تک‌نسخه و همیشه محدود.",
    },
  },
  {
    question: {
      en: "Is your gold solid or plated?",
      fa: "طلای شما جامد است یا روکش‌شده؟",
    },
    answer: {
      en: "Every piece is solid 18k gold. We do not use plating, vermeil or gold fill, so the colour will not wear away with time.",
      fa: "همهٔ قطعه‌ها طلای جامد ۱۸ عیار هستند. ما از روکش، ورمیل یا طلای توپر استفاده نمی‌کنیم؛ بنابراین رنگ هرگز با گذر زمان از بین نمی‌رود.",
    },
  },
  {
    question: {
      en: "How long does shipping take?",
      fa: "ارسال چقدر طول می‌کشد؟",
    },
    answer: {
      en: "Orders over $150 ship free worldwide. Domestic orders arrive within 2–4 business days; international orders within 5–9 business days, fully insured and tracked.",
      fa: "سفارش‌های بالای ۱۵۰ دلار به سراسر جهان رایگان ارسال می‌شوند. سفارش‌های داخلی در ۲ تا ۴ روز کاری و سفارش‌های بین‌المللی در ۵ تا ۹ روز کاری، با بیمهٔ کامل و رهگیری، به دست شما می‌رسند.",
    },
  },
  {
    question: {
      en: "Can I return or exchange a piece?",
      fa: "آیا می‌توانم قطعه‌ای را مرجوع یا تعویض کنم؟",
    },
    answer: {
      en: "Yes — unworn pieces can be returned within 30 days of delivery for a full refund or exchange. Made-to-order and engraved pieces are final sale.",
      fa: "بله — قطعه‌های استفاده‌نشده تا ۳۰ روز پس از تحویل، برای بازپرداخت کامل یا تعویض پذیرفته می‌شوند. قطعه‌های سفارشی و حکاکی‌شده فروش نهایی هستند.",
    },
  },
  {
    question: {
      en: "Do you offer resizing or repairs?",
      fa: "آیا تغییر اندازه یا تعمیر ارائه می‌دهید؟",
    },
    answer: {
      en: "We do. Complimentary resizing is offered within the first year, and our atelier repairs any Desert Sands piece for the life of the jewellery.",
      fa: "بله. تغییر اندازهٔ رایگان در سال اول ارائه می‌شود و کارگاه ما هر قطعهٔ شن‌های کویر را تا پایان عمر جواهر تعمیر می‌کند.",
    },
  },
];

const baseGallery = [
  { image: "/images/editorial-dunes.jpg", caption: { en: "Golden hour, Mojave", fa: "ساعت طلایی، موهاوی" } },
  { image: "/images/collection-top-picks.jpg", caption: { en: "Stacked, never matched", fa: "لایه‌لایه، بی‌نیاز از هم‌شکلی" } },
  { image: "/images/editorial-atelier.jpg", caption: { en: "Inside the atelier", fa: "درون کارگاه" } },
  { image: "/images/collection-on-sale.jpg", caption: { en: "The Dune Edit", fa: "گزیدهٔ تپه‌ها" } },
];

export function getProducts(lang = "en") {
  return baseProducts.map((product) => ({
    ...product,
    name: pick(product.name, lang),
    collection: pick(product.collection, lang),
    badge: product.badge ? pick(product.badge, lang) : null,
    metal: pick(product.metal, lang),
    weight: pick(product.weight, lang),
    description: pick(product.description, lang),
  }));
}

export function getCollections(lang = "en") {
  return baseCollections.map((collection) => ({
    ...collection,
    title: pick(collection.title, lang),
    caption: pick(collection.caption, lang),
  }));
}

export function getFilters(lang = "en") {
  return baseFilters.map((filter) => ({
    ...filter,
    label: pick(filter.label, lang),
  }));
}

export function getJournal(lang = "en") {
  return baseJournal.map(({ dateISO, ...post }) => ({
    ...post,
    date: formatJournalDate(dateISO, lang),
    category: pick(post.category, lang),
    title: pick(post.title, lang),
    excerpt: pick(post.excerpt, lang),
    body: pick(post.body, lang),
  }));
}

export function getFaqs(lang = "en") {
  return baseFaqs.map((faq) => ({
    question: pick(faq.question, lang),
    answer: pick(faq.answer, lang),
  }));
}

export function getGallery(lang = "en") {
  return baseGallery.map((item) => ({
    ...item,
    caption: pick(item.caption, lang),
  }));
}
