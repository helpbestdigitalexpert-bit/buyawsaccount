import type { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/blog";
import {
  getHomepageSections,
  getHomepageFaqs,
  findSection,
  parseH3Subsections,
  parseSteps,
} from "@/lib/content-sections";
import { SITE_CONFIG } from "@/lib/site-config";
import { stripMarkdown } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { IntroSection } from "@/components/home/IntroSection";
import { VariantMarketplace } from "@/components/home/VariantMarketplace";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { DetailedInfoSection } from "@/components/home/DetailedInfoSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FAQPreview } from "@/components/home/FAQPreview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { TelegramCtaBand } from "@/components/home/TelegramCtaBand";
import homeMeta from "@/content/generated-meta.json";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} – ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const blogPosts = getAllBlogPosts().slice(0, 3);
  const homepage = getHomepageSections();
  const headline = homeMeta.homepage.headline;

  // The sourced homepage content, mapped onto the page's sections — nothing
  // from src/content/homepage.md is dropped, only reorganized:
  //   intro paragraph 1 -> Hero
  //   intro paragraph 2 -> Intro/trust section
  //   "What is..." / "Why buy verified" / "What you'll get" / "Types of accounts" -> Detailed info cards
  //   "Trusted and Nimble: Why Choose..." -> Why Choose Us cards
  //   "How to Order..." -> How It Works steps
  //   "Frequently Asked Questions" -> FAQ preview
  //   "Also Explore..." + "Conclusion" -> closing editorial section
  const introParagraphs = homepage.intro.split(/\r?\n\s*\r?\n/).filter(Boolean);
  const heroIntro = stripMarkdown(introParagraphs[0] ?? "");
  const secondParagraph = introParagraphs[1] ?? "";

  const detailedTitles = [
    "what is an aws account",
    "why buy a verified aws account",
    "what will you get with our verified aws account",
    "types of aws accounts we offer",
  ];
  const detailedSections = homepage.sections.filter((s) =>
    detailedTitles.some((t) => s.title.toLowerCase().includes(t)),
  );

  const closingTitles = ["also explore our other cloud account solutions", "conclusion"];
  const closingSections = homepage.sections.filter((s) =>
    closingTitles.some((t) => s.title.toLowerCase().includes(t)),
  );

  const whySection = findSection(homepage.sections, "why choose buyawcaccount");
  const howSection = findSection(homepage.sections, "how to order");
  const homepageFaqs = getHomepageFaqs();

  return (
    <>
      <Hero headline={headline} intro={heroIntro} guideHref="/blog/buy-aws-account" />

      <TrustStrip />

      {secondParagraph && <IntroSection paragraph={secondParagraph} />}

      <Container className="py-16 sm:py-20">
        <RevealOnScroll>
          <div className="mb-10 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
              Explore Our Cloud Account Options
            </h2>
            <p className="mt-3 text-text-muted">
              Choose the account configuration that fits your workload — every variant we sell,
              across every provider, with live pricing.
            </p>
          </div>
        </RevealOnScroll>
        <VariantMarketplace />
      </Container>

      {whySection && (
        <WhyChooseUs heading={whySection.title} items={parseH3Subsections(whySection.body)} />
      )}

      <DetailedInfoSection
        heading="Detailed Cloud Account Information"
        intro="Everything covered in our full AWS spotlight guide — what an account gives you access to, what you'll receive, and the account types we offer."
        sections={detailedSections}
      />

      {howSection && (
        <HowItWorks heading={howSection.title} steps={parseSteps(howSection.body)} />
      )}

      {closingSections.length > 0 && (
        <Container className="py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-5">
            {closingSections.map((section) => (
              <RevealOnScroll key={section.title}>
                <section
                  aria-label={section.title}
                  className="rounded-2xl border border-border bg-surface/60 p-6 sm:p-8"
                >
                  <h2 className="font-display text-xl font-bold text-text sm:text-2xl">
                    {section.title}
                  </h2>
                  <div className="mt-5 max-w-[75ch]">
                    <MarkdownContent markdown={section.body} />
                  </div>
                </section>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      )}

      <FAQPreview items={homepageFaqs} />

      <BlogPreview posts={blogPosts} />

      <TelegramCtaBand />
    </>
  );
}
