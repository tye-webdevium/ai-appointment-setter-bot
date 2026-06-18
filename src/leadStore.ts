import { LeadProfile } from "./types.js";

const leads = new Map<number, LeadProfile>();

export function getLead(chatId: number): LeadProfile {
  const existing = leads.get(chatId);
  if (existing) return existing;

  const lead: LeadProfile = {
    score: 0,
    stage: "new",
    messages: []
  };

  leads.set(chatId, lead);
  return lead;
}

export function updateLead(chatId: number, lead: LeadProfile): void {
  leads.set(chatId, lead);
}
