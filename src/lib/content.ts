import fs from "node:fs";
import path from "node:path";

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

/** Reads a product's long-form markdown body (server-side only). */
export function getProductMarkdown(contentSlug: string): string {
  const file = path.join(CONTENT_DIR, "products", `${contentSlug}.md`);
  return fs.readFileSync(file, "utf-8");
}

export function getHomepageMarkdown(): string {
  return fs.readFileSync(path.join(CONTENT_DIR, "homepage.md"), "utf-8");
}

export function getRefundPolicyMarkdown(): string {
  return fs.readFileSync(
    path.join(CONTENT_DIR, "refund-policy.md"),
    "utf-8",
  );
}
