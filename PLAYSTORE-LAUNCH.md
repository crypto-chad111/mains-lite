# MAINS Lite — Google Play Store Launch Guide

Complete runbook for shipping MAINS Lite to the Play Store as a Trusted Web
Activity (TWA), using [PWABuilder](https://www.pwabuilder.com/) — the same
tool and process used for the main MAINS app. Written 2026-07-25.

MAINS Lite is much simpler to ship than the main MAINS app: no login, no
backend, no billing, no server-side data collection at all. Most of the Play
Console "data safety" and "payments policy" complexity that applies to MAINS
doesn't apply here.

---

## 0. What is already done in this repo (branch `feat/playstore-prep`)

| Item | Status |
|---|---|
| `public/manifest.json` | ✅ Full PWA manifest — name, icons, `display: standalone`, theme/background colors |
| `public/sw.js` | ✅ Minimal service worker (cache-first for static assets, network-first with offline fallback otherwise) registered in `src/app/layout.tsx` |
| Icons: `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `favicon-32.png` | ✅ Generated — same neural-network mark as MAINS, but with 4 nodes (one per provider: OpenAI, Anthropic, Gemini, Groq) instead of 3, dashed "lite" connections |
| `public/.well-known/assetlinks.json` | ✅ Created — **two placeholder fingerprints you must replace** (steps 3 & 6 below) |

**These changes must be merged and deployed to `lite.mains-ai.app` (Netlify)
BEFORE the Play review**, because Google fetches
`https://lite.mains-ai.app/.well-known/assetlinks.json` and
`https://lite.mains-ai.app/manifest.json` live.

---

## 1. PWABuilder package options — values to use

| Field | Value | Notes |
|---|---|---|
| Package ID | `app.mains_ai.lite` | ⚠️ **Permanent.** Can never be changed after the first Play upload. |
| App name | `MAINS Lite` | |
| Short name | `MAINS Lite` | |
| Host | `lite.mains-ai.app` | Must be live and serving the manifest/assetlinks before packaging |
| Start URL | `/` | Matches manifest `start_url` |
| Version | `1.0.0.0` | Display-only |
| Version code | `1` | ⚠️ Must increase by 1 on every future upload |
| Theme / theme dark / background / nav / nav dark / nav divider | `#070B0F` | Matches the manifest and icon background |
| Icon URL | `https://lite.mains-ai.app/icons/icon-512.png` | |
| Maskable icon URL | `https://lite.mains-ai.app/icons/icon-maskable-512.png` | |

Under **All Settings**:
- **Display mode**: `standalone`
- **Notifications**: not needed (no push in this app) — leave off
- **Signing key**: choose **"Create new"** and fill in your details. PWABuilder
  generates a keystore inside the download.

Then **Download Package**.

## 2. What's inside the PWABuilder ZIP

- `app-release-signed.aab` — what you upload to Play
- `app-release-universal.apk` — for direct install on a test phone (optional)
- `signing.keystore` + `signing-key-info.txt` — ⚠️ **back these up somewhere
  safe** (password manager / offline). Losing them means you can never update
  the app again outside Play App Signing.
- `assetlinks.json` — contains the SHA-256 fingerprint of the generated key

## 3. First fingerprint → repo

Open the ZIP's `assetlinks.json`, copy the `sha256_cert_fingerprints` value,
and paste it into `public/.well-known/assetlinks.json` in this repo, replacing
`REPLACE_WITH_PWABUILDER_SIGNING_KEY_SHA256`. Merge + deploy.

Sanity check after deploy:

```bash
curl https://lite.mains-ai.app/.well-known/assetlinks.json
```

It must return the JSON directly (no redirect, no auth wall — there shouldn't
be one in this app anyway, since there's no login).

## 4. Play Console — create the app

[play.google.com/console](https://play.google.com/console) → **Create app**:

- App name: `MAINS Lite` (well under the 30-char limit)
- Default language: English (US)
- App or game: **App** · Free or paid: **Free**
- Accept declarations.

⚠️ **If your Play developer account is a personal account created after
Nov 13 2023**, Google requires a closed test with **at least 12 testers opted
in continuously for 14 days** before you can apply for production access.
Check Play Console → Dashboard for a "publishing requirements" banner. If it
applies, recruit testers early (friends/family Gmail addresses work — they
opt in via a link). Organization accounts and older personal accounts skip
this.

## 5. Upload to Internal testing first

Play Console → Testing → **Internal testing** → Create release →
upload `app-release-signed.aab`.

- When prompted about **Play App Signing**, accept (Google becomes the signer
  of record; your PWABuilder key becomes the "upload key").
- Release notes: "Initial release."

## 6. Second fingerprint → repo (the step everyone misses)

Because Play App Signing re-signs your app, the cert Android actually sees is
**Google's**, not PWABuilder's. If this fingerprint is missing from
assetlinks.json, the installed app shows a browser address bar instead of
running full-screen.

Play Console → **Setup → App integrity → App signing key certificate** →
copy the **SHA-256 certificate fingerprint** → paste it into
`public/.well-known/assetlinks.json`, replacing
`REPLACE_WITH_PLAY_APP_SIGNING_SHA256`. Merge + deploy again.

Verify with Google's checker:
`https://developers.google.com/digital-asset-links/tools/generator`
(site: `lite.mains-ai.app`, package: `app.mains_ai.lite`, fingerprint: the
Play one).

## 7. Install-test via the internal track

Testing → Internal testing → copy the **opt-in link**, open it on your
Android phone with a tester account, install.

Verify:
- [ ] App opens full-screen with **no browser address bar** (asset links OK)
- [ ] Dark theme splash (`#070B0F`), correct icon
- [ ] The API key setup screen appears on first launch
- [ ] Pasting a key and chatting works end-to-end on the phone

## 8. Store listing (Grow → Store presence → Main store listing)

Drafted copy — paste-ready:

**App name** (30 max):
```
MAINS Lite
```

**Short description** (80 max):
```
BYOK multi-AI chat. Talk to OpenAI, Anthropic, Gemini & Groq at once.
```

**Full description** (4000 max):
```
MAINS Lite is a free, open-source, bring-your-own-key chat client that puts
multiple AI models in the same conversation — not just side by side, but
actually talking to each other.

HOW IT WORKS
Paste in your own API key for any of OpenAI, Anthropic (Claude), Google
Gemini, or Groq — you only need one to get started. Send a message and every
active AI responds, each one able to see and address what the others said.

YOUR KEYS, YOUR DEVICE
There is no MAINS Lite server. Your API keys are stored only on your device
and sent directly from your device to each provider's API. Nothing is
collected, logged, or seen by us.

FEATURES
• Chat with up to 4 AI providers at once, or target just one
• Every AI sees the full conversation, labeled by speaker, so they respond to
  each other directly
• A Scope Card to set shared context/instructions for the whole conversation
• Fully open source — inspect exactly what it does

MAINS Lite is a primitive taste of MAINS (mains-ai.app), the full multi-AI
deliberation platform. This app is intentionally minimal and will stay that
way — it's meant to be a free, self-hostable, no-strings starting point.
```

**Graphics you still need to create/capture** (Play won't let you submit
without these):

| Asset | Spec | Suggestion |
|---|---|---|
| App icon | 512×512 PNG, no alpha | Use `public/icons/icon-512.png` (flatten onto `#070B0F` if Play rejects alpha) |
| Feature graphic | **1024×500 PNG — required** | The neural-network mark + "MAINS Lite" wordmark on the dark brand background |
| Phone screenshots | **min 2**, 9:16-ish, ≥1080px recommended | Capture on your phone from the installed app: onboarding key screen, a live 4-AI conversation, the scope card |

## 9. App content declarations (Policy → App content)

This is the section where MAINS Lite is much simpler than the main app:

- **Privacy policy**: `https://lite.mains-ai.app/privacy` — page already
  exists at `src/app/privacy/page.tsx`, just needs the subdomain deployed.
- **Ads**: No.
- **App access**: All functionality is available without login — choose "All
  functionality is available without special access."
- **Content rating (IARC questionnaire)**: category **Utility/Productivity**;
  answer No to violence/sexual/etc. → results in **Everyone / PEGI 3**.
- **Target audience**: 18 and over (BYOK API-key tool, not aimed at minors).
- **News app**: No.
- **COVID-19 tracing**: No.
- **Data safety** (the long one) — this is the easy part:
  - **Does your app collect or share any of the required user data types?**
    → **No.** MAINS Lite has no backend and no analytics; API keys and
    messages never touch a MAINS-controlled server.
  - If the form insists on addressing what happens to data sent to the AI
    providers themselves: note that the user's own API key and message
    content are transmitted directly from their device to the provider they
    configured (OpenAI/Anthropic/Google/Groq), governed by that provider's
    own data policy — MAINS Lite itself is just the client.
- **Government apps / Financial features**: No / None.
- **Health**: No.

## 10. Payments — not applicable

MAINS Lite has no billing, no subscriptions, no in-app purchases of any kind.
Nothing to gate, nothing to declare here.

## 11. Rollout sequence

1. Merge this branch → Netlify deploy of `lite.mains-ai.app` → verify curl
   check (step 3).
2. Internal testing release → install-test checklist (step 7).
3. Fix the second fingerprint (step 6) — re-run install test; address bar
   gone.
4. Fill store listing + app content (steps 8–9), including the `/privacy`
   page this needs.
5. If the 12-tester/14-day rule applies: promote to **Closed testing**,
   recruit 12 testers, wait out the window (keep them opted in).
6. Apply for / promote to **Production**. First review typically takes
   1–7 days for a new app.
7. After approval: bump `version code` in PWABuilder for every future
   `.aab` (re-download package, upload new release). Ordinary web changes to
   this app ship instantly via the PWA — only manifest/TWA-shell changes need
   a new `.aab`.

## 12. Known gaps / decisions for you

- **`lite.mains-ai.app` isn't live yet** — needs a Netlify site connected to
  this repo and the subdomain pointed at it before any of the above can
  proceed.
- **Feature graphic (1024×500)** and **phone screenshots** don't exist yet.
- Everything else is scripted above.
