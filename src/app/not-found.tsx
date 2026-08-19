import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="font-display text-6xl font-black text-accent">404</span>
      <h1 className="mt-4 font-display text-2xl font-bold text-text sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-text-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved. Browse our
        verified cloud accounts instead.
      </p>
      <Link
        href="/cloud-accounts"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#04120e] transition-transform hover:scale-105"
      >
        Browse Cloud Accounts
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </Container>
  );
}
