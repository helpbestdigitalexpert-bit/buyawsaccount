import { PRODUCTS } from "@/lib/products";
import { getProductSections, findSection } from "@/lib/content-sections";
import { estimateReadingTime } from "@/lib/format";
import type { BlogPost } from "@/types/blog";

/**
 * Blog posts are derived from the same DOCX-sourced product content — never
 * invented, no fabricated authors or publish dates (none exist in the
 * source, so none are shown). Each post reuses a product's real intro +
 * overview section + feature list as a standalone guide, distinct from the
 * full product page content so the two pages aren't byte-for-byte
 * duplicates of each other.
 */
function buildBlogPosts(): BlogPost[] {
  return PRODUCTS.map((product) => {
    const parsed = getProductSections(product.contentSlug);
    const overview =
      findSection(parsed.sections, "what is") ?? parsed.sections[0];

    const readingSource = [parsed.intro, overview?.body ?? ""].join(" ");

    return {
      slug: product.slug,
      title: product.headline,
      category: product.provider,
      excerpt: product.shortDescription,
      readingTime: estimateReadingTime(readingSource),
      image: product.imageFile,
      productSlug: product.slug,
      productTitle: product.title,
      intro: parsed.intro,
      overviewTitle: overview?.title ?? "Overview",
      overviewBody: overview?.body ?? "",
      features: product.features,
    };
  });
}

export const BLOG_POSTS: BlogPost[] = buildBlogPosts();

export function getAllBlogPosts(): BlogPost[] {
  return BLOG_POSTS;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getRelatedBlogPosts(slug: string, count = 3): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, count);
}
