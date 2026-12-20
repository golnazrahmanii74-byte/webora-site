export function interpolate(template, values = {}) {
  return Object.entries(values).reduce(
    (text, [key, value]) => text.replace(`{${key}}`, () => String(value)),
    template
  );
}

export function formatNumber(value) {
  return Number(value).toLocaleString("en-US");
}

export function formatPrice(value) {
  return `$${formatNumber(value)}`;
}

export function formatCount(value) {
  return String(value).padStart(2, "0");
}

export function formatJournalDate(iso) {
  const date = new Date(`${iso}T12:00:00`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}
