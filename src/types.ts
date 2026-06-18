export type LeadStage =
  | "new"
  | "qualifying"
  | "qualified"
  | "not_qualified"
  | "booking";

export interface LeadProfile {
  name?: string;
  company?: string;
  projectType?: string;
  budget?: string;
  timeline?: string;
  painPoint?: string;
  contact?: string;
  score: number;
  stage: LeadStage;
  messages: string[];
}
