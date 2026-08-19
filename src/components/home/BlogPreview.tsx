import Link from "next/link";
import type { BlogPost } from "@/types/blog";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { ArrowRightIcon } from "@/components/ui/icons";

export function BlogPreview({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;

  return (
    <div className="border-y border-border bg-bg-secondary/40">
      <Container className="py-16 sm:py-20">
        <RevealOnScroll>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
                From the Blog
              </h2>
              <p className="mt-2 max-w-xl text-text-muted">
                Provider-by-provider guides on what each verified account includes.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-cyan"
            >
              View all articles
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </RevealOnScroll>
        <div className="mt-8">
          <BlogGrid posts={posts} />
        </div>
      </Container>
    </div>
  );
}
