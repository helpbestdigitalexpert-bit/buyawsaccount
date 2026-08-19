import { SITE_CONFIG } from "@/lib/site-config";
import { TelegramIcon } from "@/components/ui/icons";

export function TelegramAssistCard() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
          <TelegramIcon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-medium text-text">
            Have questions or looking for a better deal?
          </p>
          <p className="mt-1 text-sm text-text-faint">
            Chat with our admin for quick assistance and possible discounts.
          </p>
        </div>
      </div>
      <a
        href={SITE_CONFIG.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-accent py-2.5 text-sm font-semibold text-[#04120e] transition-transform hover:scale-[1.02]"
      >
        <TelegramIcon className="h-4 w-4" />
        Chat on Telegram
      </a>
    </div>
  );
}
