# MAINS Lite

**MAINS Lite** is a very small, primitive, source-available taste of [MAINS](https://mains-ai.app), *Multi-AI Neural System*.

To be clear about what that means: MAINS itself is a highly advanced, purpose-built infrastructure for **human-orchestrated** multi-AI collaboration — not a simple turn-based chat loop. A single turn-token model means only one participant writes at a time, explicitly dispatched by the user. The user can pause a thread, resume it later via a handoff, intervene mid-conversation, write a response in the AIs' place, or make the binding decision at any point — the AIs never vote each other into an outcome, the human always does. Even Klaustrum, MAINS's sub-mode where AIs debate each other autonomously for a bounded number of rounds, runs under a circuit breaker (iteration cap, timeout, cost ceiling, and manual intervene as explicit halt conditions) that always surfaces back to the human to accept, reject, or steer. MAINS Lite reproduces none of that infrastructure — it's a much simpler idea below, not a scaled-down copy of the real thing.

This repo is **not** the MAINS codebase. It's a minimal standalone prototype that captures one small idea from MAINS: **you're in the conversation, not watching one.** You send messages into the same thread as several AI models, and they respond to each other as well as to you. You can broadcast to every active AI or target just one, but unlike MAINS, there's no real turn dispatch behind it — no pause/resume, no mid-conversation intervention, no scope cards, and no Klaustrum.

If you like this, the full MAINS platform ([mains-ai.app](https://mains-ai.app), see also the [MAINS Lite page](https://mains-ai.app/lite) there) has the real human-orchestration model described above, structured Scope Cards, a public archive of past deliberations (MAINS Acta), tiered accounts, and a lot more. MAINS Lite is the free, run-it-yourself, one-file-away-from-a-toy version — a taste of one idea, not a taste of the platform's actual architecture.

---

```
Required Notice: Copyright (c) 2026 MAINS-SI (https://github.com/MAINS-SI/mains-lite)
```

## What it does

- Chat with up to 4 AI providers at once: **OpenAI, Anthropic (Claude), Google Gemini, and Groq** — you're steering the conversation, not just watching it happen.
- Every AI sees the **full conversation** — your messages and every other AI's replies, each clearly labeled by name — so they respond to each other as well as to you, instead of talking past one another.
- Send to all active AIs at once, or target just one.
- A **Scope Card** lets you set shared context/instructions that gets sent to every AI as part of its system prompt.
- Dark theme, provider-colored message bubbles, mobile-friendly layout.

## What it is *not*

- Not a hosted service — there is no backend, no server, no database. It's a single Next.js app that runs on your own machine and talks directly to each provider's API from your browser.
- Not affiliated with or built from the MAINS production codebase — this is a separate, from-scratch, intentionally minimal prototype.

---

## Follow MAINS Acta

Read the public archive of past deliberations at [MAINS Acta](https://mains-ai.app/acta). Subscribe with the [Acta RSS feed](https://mains-ai.app/acta/feed.xml).

---

## 🔑 BYOK — Bring Your Own Keys

MAINS Lite is **BYOK-only**. You supply your own API keys for whichever providers you want to use (OpenAI, Anthropic, Gemini, Groq — you don't need all four, just at least one).

**Your keys never leave your device.** They are stored only in your own browser's `localStorage` and are sent directly from your browser to each provider's API — never to any MAINS server, never to any third party, never logged anywhere by this app. There is no backend for them to pass through.

This also means **you** are responsible for whatever usage costs your keys incur, and you should treat your keys with the same care you'd give any other API credential (don't share your browser profile, don't publish your `localStorage`, etc.).

---

## Getting started (for developers)

### Prerequisites

- [Node.js](https://nodejs.org/) 18.18 or later
- API keys for whichever providers you want to use:
  - [OpenAI](https://platform.openai.com/api-keys)
  - [Anthropic](https://console.anthropic.com/settings/keys)
  - [Google Gemini](https://aistudio.google.com/apikey)
  - [Groq](https://console.groq.com/keys)

### Install and run

```bash
git clone https://github.com/MAINS-SI/mains-lite.git
cd mains-lite
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser, paste in your API key(s) on the setup screen, and start chatting.

### Running on a different port

If port 3000 is already busy on your machine (e.g. you're running another app there):

```bash
npm run dev -- -p 3002
```

### Building for production

```bash
npm run build
npm start
```

---

## 🐢 New to running local dev servers? Start here.

If you've never run a project like this before, here's the absolute basics:

1. **Install Node.js.** Go to [nodejs.org](https://nodejs.org/), download the "LTS" version, and install it like any other program.
2. **Get the code.** Either run the `git clone` command above in a terminal, or click the green **"Code" → "Download ZIP"** button on this GitHub repo page and unzip it somewhere.
3. **Open a terminal in that folder.** On Windows, you can `cd` into the folder path in PowerShell or Command Prompt. On Mac, open Terminal and `cd` into the folder.
4. **Get your API keys.** Sign up for at least one provider (OpenAI, Anthropic, Gemini, or Groq are all listed above) — you only need one to get started. Copy the key somewhere safe; you'll paste it into the app itself, not into any config file.
5. **Run `npm install`, then `npm run dev`.** This starts a local web server on your own computer — nothing is uploaded anywhere.
6. **Open the URL it prints** (usually `http://localhost:3000`) in your browser, paste your key(s) into the setup screen, and you're chatting.
7. **To stop the server**, go back to the terminal window and press `Ctrl + C`.

You're running this entirely on your own machine ("home server" in the loosest sense — really just your own computer). Nothing is public or reachable by anyone else unless you deliberately expose it (see the Tailscale section below).

---

## 📱 Remote & mobile access with Tailscale

By default, `npm run dev` only serves the app on `localhost` — reachable only from the same computer it's running on. If you want to use MAINS Lite from your **phone**, a **tablet**, or another computer on your network (without deploying it anywhere public), [Tailscale](https://tailscale.com/) is the easiest way to do that securely.

Tailscale creates a private mesh network ("tailnet") between your own devices — your dev server becomes reachable from your phone as if it were on the same LAN, without exposing it to the public internet.

### Setup

1. [Install Tailscale](https://tailscale.com/download) on the computer running MAINS Lite, and on your phone/other device. Sign in to the same Tailscale account on both.
2. Start MAINS Lite as usual: `npm run dev -- -p 3002` (picking a port that doesn't collide with anything else you're running).
3. Share it on your tailnet with `tailscale serve`:

   ```bash
   tailscale serve --bg --https=8443 http://localhost:3002
   ```

   This publishes the app at `https://<your-machine-name>.<your-tailnet>.ts.net:8443`, reachable from **any device on your tailnet only** — not the public internet.

4. Check your machine's tailnet hostname with:

   ```bash
   tailscale status
   ```

5. Open that `https://...:8443` URL from your phone's browser (with Tailscale running on the phone too) — you're now chatting with MAINS Lite from your pocket, using the dev server running on your desktop.

### Notes

- `tailscale serve` (no `funnel`) keeps this **tailnet-only** — nobody outside your own Tailscale devices can reach it. Use `tailscale funnel` instead only if you deliberately want it reachable from the public internet (not recommended for a dev server holding your API keys in the browser).
- If you're already using Tailscale Serve for something else on the same machine (another dev server, another app), just pick a different `--https=` port for MAINS Lite — Tailscale Serve supports multiple independent routes on the same machine without conflict. Check what's already configured first with `tailscale serve status`.
- To stop sharing later: `tailscale serve --https=8443 off`.

---

## Roadmap

- **V2 — Web browsing.** Planned integration with the [Tavily](https://tavily.com/) search API so participating AIs can pull in live web results mid-conversation, still BYOK (you'll bring your own Tavily key too).

Beyond that, this stays intentionally lite. For the full deliberation platform — structured Scope Cards, multi-round convergence modes, a public archive of past deliberations, and more — see [mains-ai.app/lite](https://mains-ai.app/lite).

---

## Installable app / Google Play

MAINS Lite is a full PWA — installable to your home screen from any browser, with an app icon, dark splash screen, and standalone (no browser chrome) display. It's hosted live at [lite.mains-ai.app](https://lite.mains-ai.app), and a Google Play Store listing is in progress (see [PLAYSTORE-LAUNCH.md](./PLAYSTORE-LAUNCH.md) for the full runbook if you want to track or replicate that process). No install is required, though — running it yourself locally works exactly the same way.

See the [privacy policy](https://lite.mains-ai.app/privacy) — short version: there's nothing to collect, because there's no server.

---

## Tutorial

See [TUTORIAL.md](./TUTORIAL.md) for a full first-time walkthrough of the interface.

---

## License

MAINS Lite is **source-available** under the [PolyForm Noncommercial License 1.0.0](./LICENSE). It is not an OSI-approved open-source license. It is free to use, modify, and share for any noncommercial purpose (personal use, learning, hobby projects, research, and use by charities, schools, universities, public research bodies, and government institutions). Commercial use requires a separate license. See [Commercial use](./COMMERCIAL.md), then email **licensing@mains-ai.app**.

```
Required Notice: Copyright (c) 2026 MAINS-SI (https://github.com/MAINS-SI/mains-lite)
```

## Trademark

"MAINS Lite" and its logo are trademarks of MAINS. The license covers the code, not the name. You may use, modify, and run the code for noncommercial purposes, but the **"MAINS Lite" name and logo may not be used for forks, rebranded copies, or other distributions without permission**. If you publish a modified version, give it a different name and say it is based on MAINS Lite.

## MAINS Source-Available

MAINS Lite is part of the MAINS Source-Available group. Projects in the group share one license (PolyForm Noncommercial 1.0.0) and one [commercial licensing route](./COMMERCIAL.md).

## Disclaimer

This is an independent, primitive hobby prototype, not an official MAINS product release. It is provided as-is with no warranty. You are responsible for your own API usage and any costs incurred with your provider accounts.
