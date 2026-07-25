# MAINS Lite — User Tutorial

## First-time workflow: "Debate the best JavaScript framework"

---

### 1. Landing — Onboarding screen

You see a clean centered card with 4 password fields (OpenAI, Anthropic, Gemini, Groq). No chat yet — just the key setup.

Paste your API keys into any providers you want to use, then click **"Save Keys & Start Chatting"**. Keys are saved to your browser's `localStorage` — they never leave your machine.

---

### 2. Main chat interface

The header shows **"MAINS Chat"** on the left, with a **Keys** button and **Clear** button on the right.

Below the header you'll see:

- **Participant toggles** — colored pill buttons for each provider. Providers with a key are active by default. Providers without a key are grayed out.
- **Scope card** — an amber-tinted card with a textarea for conversation context. This acts as a system prompt sent to every AI.

The center shows an empty state until you start chatting.

---

### 3. Set the scope (optional but recommended)

Type in the scope card to give the conversation direction:

```
We are debating the best JavaScript framework for a large-scale SaaS app.
Consider DX, performance, ecosystem, and team productivity.
Be respectful and cite real-world examples.
```

---

### 4. Send a message — all active AIs

Type in the bottom input and press **Enter** (or click the blue send button):

```
I think React with Next.js is still the best choice. What do you think?
```

Your message appears as a blue bubble on the right. Each active AI then responds with a colored bubble on the left — color-coded by provider (green = OpenAI, orange = Anthropic, blue = Gemini, purple = Groq). Every AI receives the full conversation history — your messages and every other AI's replies, each clearly labeled by name — so they can genuinely address each other, not just reply in isolation.

---

### 5. Toggle participants mid-conversation

Click any toggle to add or remove a provider mid-chat. Toggles without a saved key stay disabled — click **Keys** to add a missing key.

---

### 6. Send to a specific AI only

Don't want to message all active AIs? Click a provider's button in the bottom toolbar (e.g., **"Gemini"**) to send your message to just that one AI.

---

### 7. Read the conversation

Each message shows:
- **User messages** — blue bubble, right-aligned
- **AI messages** — dark bubble, left-aligned, with a colored left border and provider label
- **Timestamp** in small text at the bottom

Because every AI receives the full history, they can reference each other's points naturally.

---

### 8. Start fresh

Click **Clear** in the header to reset messages, scope, and toggles. Your API keys remain saved for the next session.
