import sectionsData from "@/content/sections.json";
import homepageSectionsData from "@/content/homepage-sections.json";
import faqsData from "@/content/faqs.json";
import type { ContentSection, FaqItem, ParsedContent } from "@/types/content";

type SectionsMap = Record<string, ParsedContent>;
type FaqsMap = Record<string, FaqItem[]>;

const SECTIONS = sectionsData as SectionsMap;
const HOMEPAGE_SECTIONS = homepageSectionsData as ParsedContent;
const FAQS = faqsData as FaqsMap;

/** All parsed H2 sections for a product's long-form content, in source order. */
export function getProductSections(contentSlug: string): ParsedContent {
  return SECTIONS[contentSlug] ?? { intro: "", introWords: 0, sections: [] };
}

export function getHomepageSections(): ParsedContent {
  return HOMEPAGE_SECTIONS;
}

/** Finds a section by (partial, case-insensitive) title match. */
export function findSection(
  sections: ContentSection[],
  titleIncludes: string,
): ContentSection | undefined {
  const needle = titleIncludes.toLowerCase();
  return sections.find((s) => s.title.toLowerCase().includes(needle));
}

/** Every section except the ones rendered specially elsewhere (FAQ handled by FAQAccordion). */
export function getEditorialSections(contentSlug: string): ContentSection[] {
  return getProductSections(contentSlug).sections.filter(
    (s) => !s.title.toLowerCase().includes("frequently asked questions"),
  );
}

export function getProductFaqs(contentSlug: string): FaqItem[] {
  return FAQS[contentSlug] ?? [];
}

export interface SubSection {
  title: string;
  body: string;
}

/** Splits a section body on "### N. Title" boundaries (e.g. the "Why Choose Us" section). */
export function parseH3Subsections(body: string): SubSection[] {
  const blocks = body.split(/\n(?=###\s)/).filter((b) => b.trim().startsWith("###"));
  return blocks
    .map((block) => {
      const match = block.match(/^###\s*(?:\d+\.\s*)?(.+?)\n([\s\S]*)/);
      if (!match) return null;
      return { title: match[1].trim(), body: match[2].trim() };
    })
    .filter((v): v is SubSection => v !== null);
}

/** Splits a section body on "**Step N: Title**" boundaries (e.g. the "How to Order" section). */
export function parseSteps(body: string): SubSection[] {
  const matches = [
    ...body.matchAll(/\*\*Step\s*\d+:\s*(.+?)\*\*\n([\s\S]*?)(?=\n\*\*Step\s*\d+:|\n---|$)/g),
  ];
  return matches.map((m) => ({ title: m[1].trim(), body: m[2].trim() }));
}

export function getHomepageFaqs(): FaqItem[] {
  const faqSection = findSection(HOMEPAGE_SECTIONS.sections, "frequently asked questions");
  if (!faqSection) return [];
  const pairs = faqSection.body
    .split(/\n(?=###\s)/)
    .map((block) => block.trim())
    .filter(Boolean);
  return pairs
    .map((block) => {
      const match = block.match(/^###\s*(?:Q\d+:\s*)?(.+?)\n([\s\S]*)/);
      if (!match) return null;
      return { question: match[1].trim(), answer: match[2].trim() };
    })
    .filter((v): v is FaqItem => v !== null);
}
