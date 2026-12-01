/** Arabic-Indic (٠-٩) and Persian (۰-۹) digits → 0-9, and the Arabic decimal mark (٫) → ".". */
export const toLatinDigits = (s: string) =>
  s
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, ".");

/** Keep only English digits and, when allowed, one decimal point. */
export function cleanNumber(s: string, decimal = true) {
  // Commas are thousands separators (25,000), so they are dropped rather than read as a decimal point.
  const latin = toLatinDigits(s).replace(/[,،]/g, "");
  if (!decimal) return latin.replace(/\D/g, "");
  const [head, ...rest] = latin.replace(/[^\d.]/g, "").split(".");
  return rest.length ? `${head}.${rest.join("")}` : head;
}

/** Phone numbers: English digits, a leading +, spaces and dashes. */
export const cleanPhone = (s: string) => {
  const v = toLatinDigits(s).replace(/[^\d+\s-]/g, "");
  return v.replace(/(?!^)\+/g, "");
};

/** Digits only (e.g. a WhatsApp number for wa.me links). */
export const cleanDigits = (s: string) => toLatinDigits(s).replace(/\D/g, "");
