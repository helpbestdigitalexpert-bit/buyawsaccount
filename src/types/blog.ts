export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  /** Minutes, mechanically computed from word count — never invented. */
  readingTime: number;
  image: string;
  /** The product this guide is about — links back to the commerce page. */
  productSlug: string;
  productTitle: string;
  /** Intro paragraph, verbatim from the sourced content. */
  intro: string;
  /** The "What is X and why do you need one" style overview section, verbatim. */
  overviewTitle: string;
  overviewBody: string;
  features: string[];
}
