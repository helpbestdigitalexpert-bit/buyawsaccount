import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllBlogPosts, getBlogPostBySlug, getRelatedBlogPosts } from "@/lib/blog";
import { getProductBySlug } from "@/lib/products";
import { productImageSrc } from "@/lib/format";
import { SITE_CONFIG } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import { FeatureGrid } from "@/components/product/FeatureGrid";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { TelegramCtaBand } from "@/components/home/TelegramCtaBand";
import { ArrowRightIcon, ClockIcon } from "@/components/ui/icons";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const url = `${SITE_CONFIG.url}/blog/${post.slug}`;
  const image = productImageSrc(post.image);

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.excerpt,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const product = getProductBySlug(post.productSlug);
  const related = getRelatedBlogPosts(post.slug, 3);

  return (
    <>
      <Container className="py-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />

        <article className="mx-auto mt-6 max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-text-faint">
            <Badge tone="accent">{post.category}</Badge>
            <span className="inline-flex items-center gap-1">
              <ClockIcon className="h-3.5 w-3.5" />
              {post.readingTime} min read
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold text-text sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-text-muted">{post.excerpt}</p>

          <div className="glow-accent relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src={productImageSrc(post.image)}
              alt={post.productTitle}
              fill
              sizes="(min-width: 1024px) 768px, 100vw"
              className="object-contain p-6"
              priority
            />
          </div>

          <div className="mt-10 max-w-[75ch]">
            <MarkdownContent markdown={post.intro} />
            <h2 className="mt-2 font-display text-2xl font-bold text-text">
              {post.overviewTitle}
            </h2>
            <div className="mt-4">
              <MarkdownContent markdown={post.overviewBody} />
            </div>
          </div>

          {post.features.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-xl font-bold text-text">
                Key Highlights
              </h2>
              <div className="mt-4">
                <FeatureGrid features={post.features} />
              </div>
            </div>
          )}

          {product && (
            <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-border-strong bg-accent-soft p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-text">
                  Ready to order? {product.title}
                </p>
                <p className="mt-1 text-sm text-text-muted">
                  See live pricing, every variant, and order in minutes.
                </p>
              </div>
              <Link
                href={`/${product.slug}`}
                className="inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#04120e] transition-transform hover:scale-105"
              >
                View Product
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          )}
        </article>
      </Container>

      <TelegramCtaBand />

      {related.length > 0 && (
        <Container className="py-16">
          <h2 className="font-display text-2xl font-bold text-text">More Guides</h2>
          <div className="mt-6">
            <BlogGrid posts={related} />
          </div>
        </Container>
      )}
    </>
  );
}
