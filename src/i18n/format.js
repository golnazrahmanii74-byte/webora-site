export function interpolate(template, values = {}) {
  return Object.entries(values).reduce(
    (text, [key, value]) => text.replace(`{${key}}`, () => String(value)),
    template
  );
}

export function formatNumber(value, lang = "en") {
  return Number(value).toLocaleString(lang === "fa" ? "fa-IR" : "en-US");
}

export function formatPrice(value, lang = "en") {
  const amount = formatNumber(value, lang);
  return lang === "fa" ? `${amount} دلار` : `$${amount}`;
}

export function formatCount(value, lang = "en") {
  if (lang !== "fa") return String(value).padStart(2, "0");
  return Number(value).toLocaleString("fa-IR", {
    minimumIntegerDigits: 2,
    useGrouping: false,
  });
}

export function formatJournalDate(iso, lang = "en") {
  const date = new Date(`${iso}T12:00:00`);
  return new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}
