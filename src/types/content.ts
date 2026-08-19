export interface ContentSection {
  title: string;
  body: string;
  words: number;
}

export interface ParsedContent {
  intro: string;
  introWords: number;
  sections: ContentSection[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
