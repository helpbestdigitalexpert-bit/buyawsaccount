import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types/blog";
import { productImageSrc } from "@/lib/format";
import { ArrowRightIcon, ClockIcon } from "@/components/ui/icons";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_0_0_1px_var(--color-border-strong),0_20px_40px_-20px_rgba(45,212,191,0.25)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-secondary">
        <Image
          src={productImageSrc(post.image)}
          alt={post.productTitle}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2 text-xs text-text-faint">
          <span className="rounded-full border border-border px-2.5 py-0.5 font-medium tracking-wide text-accent uppercase">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <ClockIcon className="h-3.5 w-3.5" />
            {post.readingTime} min read
          </span>
        </div>
        <h3 className="font-display text-base font-semibold text-text">{post.title}</h3>
        <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-text-faint">
          {post.excerpt}
        </p>
        <span className="inline-flex items-center gap-1 pt-1 text-sm font-medium text-accent">
          Read Guide
          <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
