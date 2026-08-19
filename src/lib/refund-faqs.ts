import type { FaqItem } from "@/types/content";

/**
 * Hand-mapped from src/content/refund-policy.md — each answer is the
 * verbatim policy text, just reframed under a question so it reads as an
 * FAQ entry. Nothing here is invented; see the Refund Policy page for the
 * full, unedited source.
 */
export const REFUND_FAQS: FaqItem[] = [
  {
    question: "Do you offer a login guarantee?",
    answer:
      "Yes — 100%. Every account we sell is tested before delivery, so you get working login credentials, full email inbox access, and 2FA setup for security. If you cannot log in within 24 hours of delivery, we troubleshoot with you, replace the account for free, or issue a full refund.",
  },
  {
    question: "What does the 30-day money-back guarantee cover?",
    answer:
      "Covered: credentials that don't work, an account suspended due to our fault, missing advertised features, or delayed delivery. Not covered: change of mind, suspension from your own misuse (spam, fraud), expired credits, or provider limitations.",
  },
  {
    question: "How do I request a refund or replacement?",
    answer:
      "Contact us with your order number and issue details via email (support@buyawcaccount.com), live chat on the website, or Telegram (24/7). We respond within 24–48 hours.",
  },
  {
    question: "How does the replacement policy work?",
    answer:
      "We offer a free replacement within 72 hours of delivery, matching the same specifications as the original order, so project delays are minimized.",
  },
  {
    question: "How long does refund processing take?",
    answer:
      "Refunds are issued to your original payment method (crypto refunds use the current exchange rate) and typically take 5–10 business days to process.",
  },
];
