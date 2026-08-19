import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { getAllProducts } from "@/lib/products";
import { Logo } from "@/components/ui/Logo";
import { TelegramIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const products = getAllProducts();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-bg-secondary">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
        aria-hidden="true"
      />

      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div className="max-w-sm sm:col-span-2 lg:col-span-1">
          <Logo className="h-11" />
          <p className="mt-5 text-sm leading-relaxed text-text-faint">
            {SITE_CONFIG.description}
          </p>
          <a
            href={SITE_CONFIG.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-border-strong bg-accent-soft px-4 py-2 text-sm font-medium text-accent transition-all duration-200 hover:bg-accent hover:text-[#04120e]"
          >
            <TelegramIcon className="h-4 w-4" />
            Chat on Telegram
          </a>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wide text-text uppercase">
            Cloud Accounts
          </h3>
          <ul className="mt-4 space-y-2.5">
            {products.map((product) => (
              <li key={product.slug}>
                <Link
                  href={`/${product.slug}`}
                  className="text-sm text-text-faint transition-colors hover:text-accent"
                >
                  {product.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wide text-text uppercase">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href="/" className="text-sm text-text-faint transition-colors hover:text-accent">
                Home
              </Link>
            </li>
            <li>
              <Link href="/cloud-accounts" className="text-sm text-text-faint transition-colors hover:text-accent">
                Cloud Accounts
              </Link>
            </li>
            <li>
              <Link href="/faq" className="text-sm text-text-faint transition-colors hover:text-accent">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-sm text-text-faint transition-colors hover:text-accent">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/refund-policy" className="text-sm text-text-faint transition-colors hover:text-accent">
                Refund Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wide text-text uppercase">
            Support
          </h3>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-text-faint transition-colors hover:text-accent"
              >
                <TelegramIcon className="h-3.5 w-3.5" />
                Telegram Support
              </a>
            </li>
            <li>
              <Link href="/faq" className="text-sm text-text-faint transition-colors hover:text-accent">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/refund-policy" className="text-sm text-text-faint transition-colors hover:text-accent">
                Refund Policy
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="text-sm text-text-faint transition-colors hover:text-accent"
              >
                {SITE_CONFIG.supportEmail}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-border py-6">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-text-faint sm:flex-row">
          <p>
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <nav aria-label="Footer" className="flex items-center gap-4">
            <Link href="/cloud-accounts" className="transition-colors hover:text-accent">
              Cloud Accounts
            </Link>
            <Link href="/faq" className="transition-colors hover:text-accent">
              FAQ
            </Link>
            <Link href="/refund-policy" className="transition-colors hover:text-accent">
              Refund Policy
            </Link>
          </nav>
        </Container>
      </div>
      <div className="border-t border-border py-4">
        <Container>
          <p className="text-center text-[11px] leading-relaxed text-text-faint sm:text-left">
            Not affiliated with AWS, Google Cloud, Microsoft Azure, DigitalOcean, Oracle, Linode,
            OVHcloud, UpCloud, Kamatera, or Amazon SES.
          </p>
        </Container>
      </div>
    </footer>
  );
}
