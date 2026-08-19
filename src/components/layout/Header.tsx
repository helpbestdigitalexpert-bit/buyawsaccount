"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/lib/site-config";
import { CartButton } from "@/components/layout/CartButton";
import { SearchOverlay } from "@/components/search/SearchOverlay";
import { Logo } from "@/components/ui/Logo";
import {
  CloseIcon,
  MenuIcon,
  SearchIcon,
  TelegramIcon,
} from "@/components/ui/icons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Cloud Accounts", href: "/cloud-accounts" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Refund Policy", href: "/refund-policy" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Close the mobile menu on route change — adjusted during render (React's
  // recommended pattern for resetting state when a value changes) rather
  // than in an effect, so no extra render/flash of the open menu occurs.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className="glass-surface sticky top-0 z-40 border-b border-border relative">
        {/* Hairline accent gradient — subtle, not glowing. */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
          aria-hidden="true"
        />

        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
          <Logo className="h-10 sm:h-11 lg:h-12" priority />

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-accent-soft text-accent"
                      : "text-text-muted hover:bg-surface hover:text-text"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-text-muted transition-all duration-200 hover:border-border-strong hover:bg-surface hover:text-text active:scale-95"
              aria-label="Search products"
            >
              <SearchIcon className="h-5 w-5" />
            </button>

            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-border text-text-muted transition-all duration-200 hover:border-accent/50 hover:bg-accent-soft hover:text-accent active:scale-95 sm:inline-flex"
              aria-label="Chat with us on Telegram"
            >
              <TelegramIcon className="h-5 w-5" />
            </a>

            <CartButton />

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-text-muted transition-all duration-200 hover:border-border-strong hover:bg-surface hover:text-text active:scale-95 lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-border bg-bg-secondary shadow-2xl">
            <div className="flex h-16 flex-shrink-0 items-center justify-between border-b border-border px-4">
              <Logo className="h-9" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full text-text-faint transition-colors hover:bg-surface hover:text-text"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile primary" className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const active =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-xl px-4 py-3.5 text-base font-medium transition-colors duration-200 ${
                          active
                            ? "bg-accent-soft text-accent"
                            : "text-text-muted hover:bg-surface hover:text-text"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex-shrink-0 border-t border-border p-4">
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-sm font-semibold text-[#04120e] transition-transform duration-200 active:scale-95"
              >
                <TelegramIcon className="h-4 w-4" />
                Chat on Telegram
              </a>
            </div>
          </div>
        </div>
      )}

      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </>
  );
}
