import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Renders long-form DOCX-sourced markdown as the article body.
 *
 * The source content includes one leading `# Heading` per section, which we
 * strip out during content extraction (see src/content/*) because each page
 * already renders its own single <h1>. That means the markdown here starts
 * at `##`, which maps naturally to <h2> (major sections) / <h3> (subsections)
 * per the site's heading hierarchy.
 */
export function MarkdownContent({
  markdown,
  compact = false,
}: {
  markdown: string;
  /** Tighter spacing for use inside cards/callouts instead of full article flow. */
  compact?: boolean;
}) {
  return (
    <div className={compact ? "prose-cloud prose-cloud-compact" : "prose-cloud"}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  );
}
