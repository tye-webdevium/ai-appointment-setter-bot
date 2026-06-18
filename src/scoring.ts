import { LeadProfile } from "./types.js";

export function scoreLead(text: string, lead: LeadProfile): number {
  let score = lead.score;
  const lower = text.toLowerCase();

  if (lower.includes("website") || lower.includes("web app") || lower.includes("app")) score += 15;
  if (lower.includes("automation") || lower.includes("api") || lower.includes("integration")) score += 20;
  if (lower.includes("wordpress") || lower.includes("shopify") || lower.includes("crm")) score += 10;
  if (lower.includes("urgent") || lower.includes("asap") || lower.includes("30 days")) score += 15;
  if (lower.includes("$") || lower.includes("budget")) score += 10;
  if (lower.includes("lead") || lower.includes("sales") || lower.includes("revenue")) score += 15;

  return Math.min(score, 100);
}

export function stageFromScore(score: number) {
  if (score >= 60) return "qualified";
  if (score >= 20) return "qualifying";
  return "new";
}
