# MAINS Lite — Google Play Store Launch Guide

Complete runbook for shipping MAINS Lite to the Play Store as a Trusted Web
Activity (TWA), using [PWABuilder](https://www.pwabuilder.com/) — the same
tool and process used for the main MAINS app. Written 2026-07-25, last
updated 2026-07-26.

**Current status: `lite.mains-ai.app` is live** and connected to this repo's
`main` branch for auto-deploy on Netlify — pick up at step 1 below.

MAINS Lite is much simpler to ship than the main MAINS app: no login, no
backend, no billing, no server-side data collection at all. Most of the Play
Console "data safety" and "payments policy" complexity that applies to MAINS
doesn't apply here.

---

## 0. What is already done (all merged and live on `lite.mains-ai.app`)

| Item | Status |
|---|---|
| `public/manifest.json` | ✅ Full PWA manifest — name, icons, `display: standalone`, theme/background colors, `categories`, `launch_handler: navigate-existing`, `display_override`, `related_applications` pointing at `app.mains_ai.lite` |
| `public/sw.js` | ✅ Minimal service worker (cache-first for static assets, network-first with offline fallback otherwise) registered in `src/app/layout.tsx`. Confirmed registering correctly in the live production bundle — if PWABuilder's scanner still flags "no service worker detected," that's a scanner false-negative (a page is never controlled by its own first-visit registration, per spec), not a real gap. |
| Icons: `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `favicon-32.png` | ✅ Generated — same neural-network mark as MAINS, but with 4 nodes (one per provider: OpenAI, Anthropic, Gemini, Groq) instead of 3, dashed "lite" connections |
| `public/.well-known/assetlinks.json` | ✅ Created — **two placeholder fingerprints you must replace** (steps 3 & 6 below) |
| `lite.mains-ai.app` | ✅ **Live** — Netlify site connected to this repo's `main` branch, auto-deploys on every push. Custom domain and SSL confirmed working. |
| `/privacy` page | ✅ Live at `https://lite.mains-ai.app/privacy` |

Google fetches `https://lite.mains-ai.app/.well-known/assetlinks.json` and
`https://lite.mains-ai.app/manifest.json` live during Play review, so any
further changes to either file just need a normal merge to `main` — no
separate deploy step required.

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
MAINS Lite is a free, source-available, bring-your-own-key chat client that puts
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
• Source-available, so you can inspect exactly what it does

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

- **Privacy policy**: `https://lite.mains-ai.app/privacy` — live now.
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

1. ✅ Done — `lite.mains-ai.app` is live, connected to `main` for auto-deploy.
   Sanity-checked via curl (step 3's check).
2. **← Start here.** Run PWABuilder against `https://lite.mains-ai.app`
   (step 1), download the package, paste the first fingerprint into
   `assetlinks.json` (step 3), then upload to Internal testing (step 5) and
   run the install-test checklist (step 7).
3. Fix the second fingerprint (step 6) — re-run install test; address bar
   gone.
4. Fill store listing + app content (steps 8–9) — copy is pre-drafted below,
   but the feature graphic and screenshots still need to be made (see
   Known gaps).
5. If the 12-tester/14-day rule applies: promote to **Closed testing**,
   recruit 12 testers, wait out the window (keep them opted in).
6. Apply for / promote to **Production**. First review typically takes
   1–7 days for a new app.
7. After approval: bump `version code` in PWABuilder for every future
   `.aab` (re-download package, upload new release). Ordinary web changes to
   this app ship instantly via the PWA (auto-deployed from `main`) — only
   manifest/TWA-shell changes need a new `.aab`.

## 12. Known gaps / decisions for you

- **Feature graphic (1024×500)** and **phone screenshots** don't exist yet
  — these are the only hard blockers left before a Play Console submission
  can be completed. Everything else (subdomain, manifest, service worker,
  privacy page, store copy) is done or scripted above.
- PWABuilder's manifest score will likely still flag a handful of optional
  "enhancement"-tier suggestions (widgets, `edge_side_panel`,
  `windows-control-overlay`, `tabbed` display, `share_target`, `shortcuts`,
  `file_handlers`, `protocol_handlers`) — these are Windows-desktop PWA
  features or require app functionality (file import, shareable content)
  this deliberately minimal app doesn't have. Safe to ignore; they don't
  block Play Store packaging.
