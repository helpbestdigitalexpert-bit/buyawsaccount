/**
 * Centralized site configuration.
 *
 * `telegramUrl` is the single source of truth for every Telegram CTA on the
 * site (header, product pages, cart, footer). Override it via the
 * NEXT_PUBLIC_TELEGRAM_URL environment variable if it ever needs to change
 * per-environment; otherwise edit the value below.
 */
export const SITE_CONFIG = {
  name: "BuyAwcAccount",
  domain: "buyawcaccount.com",
  url: "https://buyawcaccount.com",
  tagline: "Verified Cloud Accounts, Delivered Fast",
  description:
    "BuyAwcAccount.com is a cloud-account marketplace where you can browse verified AWS, Google Cloud, Azure, DigitalOcean and other provider accounts, compare variants, and order securely through Telegram.",
  supportEmail: "support@buyawcaccount.com",
  telegramUrl:
    process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/buyawsaccountadmin",
  currency: "USD",
  currencySymbol: "$",
} as const;
