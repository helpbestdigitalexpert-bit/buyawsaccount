import type { BlogPost } from "@/types/blog";
import { BlogCard } from "@/components/blog/BlogCard";

export function BlogGrid({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return (
      <p className="rounded-2xl border border-border bg-surface p-8 text-center text-text-faint">
        No articles found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <BlogCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
