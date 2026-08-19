import {
  DollarIcon,
  InfoIcon,
  LayersIcon,
  ListOrderedIcon,
  MailIcon,
  QuestionIcon,
  ShieldIcon,
  SparklesIcon,
  TargetIcon,
  TrendingUpIcon,
} from "@/components/ui/icons";

/** Picks a section icon from its title — purely presentational, no content impact. */
export function iconForSectionTitle(title: string) {
  const t = title.toLowerCase();
  if (t.startsWith("what is")) return InfoIcon;
  if (t.includes("what will you get") || t.includes("what an") || t.includes("gives you access"))
    return LayersIcon;
  if (t.includes("best choice") || t.includes("right for you") || t.includes("worth it"))
    return TargetIcon;
  if (t.includes("feature")) return SparklesIcon;
  if (t.includes("benefit") || t.includes("advantage") || t.includes("commit")) return TrendingUpIcon;
  if (t.includes("credit")) return DollarIcon;
  if (t.includes("port 25")) return MailIcon;
  if (t.includes("how to order") || t.includes("learn how to order")) return ListOrderedIcon;
  if (t.includes("trusted") || t.includes("why choose") || t.includes("why will you choose"))
    return ShieldIcon;
  if (t.includes("frequently asked")) return QuestionIcon;
  return InfoIcon;
}
