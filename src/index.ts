import { Telegraf } from "telegraf";
import { config } from "./config.js";
import { getLead, updateLead } from "./leadStore.js";
import { generateBotReply, summarizeLead } from "./openaiClient.js";
import { scoreLead, stageFromScore } from "./scoring.js";

const bot = new Telegraf(config.TELEGRAM_BOT_TOKEN);

bot.start(async (ctx) => {
  const chatId = ctx.chat.id;
  const lead = getLead(chatId);

  lead.stage = "qualifying";
  updateLead(chatId, lead);

  await ctx.reply(
    `Hey — I’m the ${config.BUSINESS_NAME} AI appointment setter. Tell me what you’re trying to build, fix, or automate.`
  );
});

bot.command("summary", async (ctx) => {
  const lead = getLead(ctx.chat.id);
  const summary = await summarizeLead(lead);

  await ctx.reply(`Lead summary:\n\n${summary}\n\nScore: ${lead.score}/100`);
});

bot.command("book", async (ctx) => {
  await ctx.reply(`You can book a call here:\n${config.BOOKING_URL}`);
});

bot.on("text", async (ctx) => {
  const chatId = ctx.chat.id;
  const message = ctx.message.text;
  const lead = getLead(chatId);

  lead.messages.push(message);
  lead.score = scoreLead(message, lead);
  lead.stage = stageFromScore(lead.score);

  const reply = await generateBotReply(message, lead);

  updateLead(chatId, lead);

  if (lead.stage === "qualified") {
    const summary = await summarizeLead(lead);

    await ctx.reply(
      `${reply}\n\nThis looks like a qualified project.\n\nSummary:\n${summary}\n\nBook here:\n${config.BOOKING_URL}`
    );
    return;
  }

  await ctx.reply(reply);
});

bot.catch((error) => {
  console.error("Bot error:", error);
});

bot.launch();

console.log("AI appointment setter bot is running.");

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
