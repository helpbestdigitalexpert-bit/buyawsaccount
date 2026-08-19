import { SITE_CONFIG } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { TelegramIcon } from "@/components/ui/icons";

export function TelegramCtaBand() {
  return (
    <section className="border-y border-border bg-bg-secondary">
      <Container className="flex flex-col items-center gap-5 py-14 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent">
          <TelegramIcon className="h-7 w-7" />
        </span>
        <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
          Have questions or looking for a better deal?
        </h2>
        <p className="max-w-xl text-text-muted">
          Chat with our admin for quick assistance and possible discounts on any cloud account.
        </p>
        <a
          href={SITE_CONFIG.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-[#04120e] transition-transform hover:scale-105"
        >
          <TelegramIcon className="h-4 w-4" />
          Chat on Telegram
        </a>
      </Container>
    </section>
  );
}
