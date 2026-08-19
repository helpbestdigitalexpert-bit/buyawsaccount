import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllBlogPosts } from "@/lib/blog";
import { productImageSrc } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { TelegramCtaBand } from "@/components/home/TelegramCtaBand";
import { ArrowRightIcon, ClockIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Cloud infrastructure guides covering AWS, Google Cloud, Azure, DigitalOcean and other providers — what each account gives you and how to choose.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllBlogPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <Container className="py-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

        <div className="mt-6 max-w-2xl">
          <Badge tone="accent">Cloud Infrastructure Guides</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold text-text sm:text-4xl">Blog</h1>
          <p className="mt-4 text-base leading-relaxed text-text-muted">
            Provider-by-provider guides to what a verified account actually gives you — written
            from the same product research behind every listing on the site.
          </p>
        </div>

        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="group mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-border-strong lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-secondary lg:aspect-auto">
              <Image
                src={productImageSrc(featured.image)}
                alt={featured.productTitle}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-text-faint">
                <span className="rounded-full border border-border px-2.5 py-0.5 font-medium tracking-wide text-accent uppercase">
                  Featured · {featured.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ClockIcon className="h-3.5 w-3.5" />
                  {featured.readingTime} min read
                </span>
              </div>
              <h2 className="font-display text-xl font-bold text-text sm:text-2xl">
                {featured.title}
              </h2>
              <p className="text-sm leading-relaxed text-text-muted">{featured.excerpt}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
                Read Guide
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        )}

        <div className="mt-12">
          <BlogGrid posts={rest} />
        </div>
      </Container>

      <TelegramCtaBand />
    </>
  );
}
