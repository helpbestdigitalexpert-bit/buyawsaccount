import { SITE_CONFIG } from "@/lib/site-config";

export function formatPrice(amount: number): string {
  return `${SITE_CONFIG.currencySymbol}${amount.toLocaleString("en-US")}`;
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : maxLength)}…`;
}

export interface TelegramOrderLine {
  productTitle: string;
  variantName: string;
  quantity: number;
  unitPrice: number;
}

/** Builds a `t.me` deep-link that opens a pre-filled order message. */
export function buildTelegramOrderUrl(
  lines: TelegramOrderLine[],
  total: number,
): string {
  const itemText = lines
    .map(
      (l) =>
        `- ${l.productTitle} — ${l.variantName} x${l.quantity} (${formatPrice(
          l.unitPrice * l.quantity,
        )})`,
    )
    .join("\n");

  const message = [
    "Hello, I would like to order:",
    "",
    itemText,
    "",
    `Cart Total: ${formatPrice(total)}`,
  ].join("\n");

  const base = SITE_CONFIG.telegramUrl.replace(/\/+$/, "");
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** Builds the Telegram message for a single product + variant (product-page Order Now). */
export function buildTelegramProductUrl(
  productTitle: string,
  variantName: string,
  price: number,
  quantity = 1,
): string {
  return buildTelegramOrderUrl(
    [{ productTitle, variantName, quantity, unitPrice: price }],
    price * quantity,
  );
}

/** Encodes an image filename living under /public/products/ for safe use in <img src>/next/image. */
export function productImageSrc(fileName: string): string {
  return `/products/${encodeURIComponent(fileName)}`;
}

/** Mechanically computed reading time (words / 200wpm), never an invented figure. */
export function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Strips markdown emphasis/link syntax for use in plain-text contexts (e.g. the hero). */
export function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/\[(.+?)\]\(.+?\)/g, "$1")
    .replace(/`(.+?)`/g, "$1")
    .trim();
}
