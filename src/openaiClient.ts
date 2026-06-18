import OpenAI from "openai";
import { config } from "./config.js";
import { LeadProfile } from "./types.js";

const openai = new OpenAI({
  apiKey: config.OPENAI_API_KEY
});

export async function generateBotReply(userMessage: string, lead: LeadProfile): Promise<string> {
  const systemPrompt = `
You are an AI appointment setter for ${config.BUSINESS_NAME}.
Your job is to qualify software, website, automation, and AI integration leads.

Ask concise follow-up questions. Do not over-explain.
Collect:
- project type
- business goal
- timeline
- budget range
- current platform
- contact info

If the lead seems qualified, summarize the project and recommend booking a call.
Use a confident senior developer tone.
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.4,
    messages: [
      { role: "system", content: systemPrompt },
      {
        role: "user",
        content: `
Lead profile:
${JSON.stringify(lead, null, 2)}

Latest user message:
${userMessage}
`
      }
    ]
  });

  return response.choices[0]?.message?.content ?? "Can you share a little more about the project?";
}

export async function summarizeLead(lead: LeadProfile): Promise<string> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content: "Summarize this lead for a developer reviewing a booked appointment. Be concise and practical."
      },
      {
        role: "user",
        content: JSON.stringify(lead, null, 2)
      }
    ]
  });

  return response.choices[0]?.message?.content ?? "No summary available.";
}
