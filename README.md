# AI Appointment Setter Bot

A Telegram-based AI appointment setter demo built with **TypeScript, Node.js, Telegraf, and OpenAI**.

This bot qualifies inbound leads, captures project details, recommends next steps, and routes qualified prospects to a booking link.

## Why this exists

This project demonstrates the same skills needed for bot developer contracts:

- Telegram Bot API
- OpenAI API integration
- Lead qualification
- Conversational state management
- Structured bot responses
- Webhook-style business automation logic
- Production-ready TypeScript structure

## Features

- Conversational intake flow
- AI-generated follow-up questions
- Lead scoring
- Project summary extraction
- Booking handoff
- Environment-based configuration
- TypeScript strict mode

## Setup

```bash
npm install
cp .env.example .env
```

Add your credentials to `.env`.

## Run locally

```bash
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Telegram bot setup

1. Open Telegram.
2. Search for `@BotFather`.
3. Run `/newbot`.
4. Copy the token into `.env` as `TELEGRAM_BOT_TOKEN`.
5. Start this app.
6. Message your bot.

## Demo conversation

User:

> I need a website rebuilt and maybe some automations.

Bot:

> What platform is your current site on, what business goal are you trying to improve, and how soon do you need this completed?

User:

> WordPress. Need more leads. Within 30 days.

Bot:

> Based on your timeline and goal, this looks like a qualified project. Here is a quick summary...

## Notes

This demo uses Telegram polling for simplicity. In production, use webhooks, persistent storage, logging, monitoring, rate limits, and a real calendar API.
