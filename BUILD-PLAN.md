# MAINS Lite — Build Plan

This is the sprint tracker for **this repo only**. MAINS Lite is a separate
product from the main MAINS platform (github.com/crypto-chad111/MAINS,
private) — it has its own history, its own roadmap, and its own launch
track. You shouldn't need to open the main MAINS repo's `BUILD-PLAN.md` to
know what's going on here.

## How to read this file

- **Sprint index** below is the source of truth for current status — scan it
  first.
- Each sprint section below the index has a goal, what shipped (or is
  scoped), and a definition of done where relevant.
- Status markers: `✅ SHIPPED` · `🟡 IN PROGRESS` · `⬜ SCOPED` (planned, not
  started) · `❌ DROPPED`.

---

## Sprint index

```text
Sprint 1  — MVP: BYOK multi-AI chat prototype ✅ SHIPPED
Sprint 2  — Dark theme + critical bug fixes ✅ SHIPPED
Sprint 3  — Open-source release (public repo, license, docs) ✅ SHIPPED
Sprint 4  — PWA + Play Store packaging prep ✅ SHIPPED
Sprint 5  — Content accuracy pass (marketing + README copy) ✅ SHIPPED
Sprint 6  — Hosting: lite.mains-ai.app live ✅ SHIPPED
Sprint 7  — Google Play Store submission 🟡 IN PROGRESS
Sprint 8  — UI polish: header title + input size ✅ SHIPPED
Sprint 9  — Save to File: cross-device session save/load ✅ SHIPPED
Sprint 10 — About page + Keys/About non-destructive navigation ✅ SHIPPED
```

---

## Sprint 1 — MVP: BYOK multi-AI chat prototype ✅ SHIPPED

**Goal:** Prove the core idea — multiple AI models in one conversation,
talking to each other as well as to the user, with zero backend.

Built (originally as a MAINS Code end-to-end test, later ported into this
repo):
- Next.js 14 App Router app, fully client-side
- 4 providers: OpenAI, Anthropic, Gemini, Groq — BYOK, keys in
  `localStorage` only
- Scope Card for shared conversation context
- Send to all active providers at once, or target just one
- Participant toggles per provider

---

## Sprint 2 — Dark theme + critical bug fixes ✅ SHIPPED

**Goal:** Make the prototype actually usable end-to-end.

- Full dark theme conversion across every component (all providers'
  accent colors preserved exactly)
- Fixed an SSR/`localStorage` hydration mismatch that crashed the app on
  hard refresh whenever keys were already saved
- Fixed 3 dead/deprecated provider model IDs (`gemini-1.5-flash` →
  `gemini-flash-latest`, `mixtral-8x7b-32768` → `llama-3.3-70b-versatile`,
  `claude-3-haiku-20240307` → `claude-haiku-4-5-20251001`)
- Fixed Anthropic's browser CORS block (`anthropic-dangerous-direct-browser-access` header)
- **Fixed the actual point of the app**: every AI's own replies were being
  sent to the *other* AIs as `role: assistant`, which every provider's API
  interprets as "my own prior output" — so no AI actually registered what
  the others said. Reframed so foreign turns arrive as labeled `user`-role
  context instead, with alternating-turn merging so Anthropic/Gemini's
  strict turn-order requirement doesn't break.

---

## Sprint 3 — Open-source release ✅ SHIPPED

**Goal:** Ship this as its own public, licensed, documented project.

- New public repo: github.com/crypto-chad111/mains-lite
- `LICENSE`: PolyForm Noncommercial 1.0.0 — free for noncommercial use,
  commercial use requires a separate license from the founder
- `README.md`: what it is, BYOK disclaimer, install steps, a section for
  people who've never run a local dev server, Tailscale remote/mobile
  access instructions
- `TUTORIAL.md`: first-time walkthrough
- Branded icon: a 4-node variant of the real MAINS neural-network mark
  (dark bg, node-and-hub topology) — 4 nodes instead of MAINS's 3, one per
  provider (OpenAI/Anthropic/Gemini/Groq), each colored to match that
  provider's actual message-bubble color in the app

---

## Sprint 4 — PWA + Play Store packaging prep ✅ SHIPPED

**Goal:** Make this installable, and ready to package as a Play Store TWA.

- `public/manifest.json` — full PWA manifest, later extended with
  `categories`, `launch_handler: navigate-existing`, `display_override`,
  `related_applications` (pointing at the `app.mains_ai.lite` package ID)
- `public/sw.js` — minimal service worker (cache-first static assets,
  network-first with offline fallback otherwise)
- `public/.well-known/assetlinks.json` — Digital Asset Links for TWA
  verification, package ID `app.mains_ai.lite`
- `/privacy` page — required for Play Console submission (short version:
  nothing to collect, there's no server)
- `PLAYSTORE-LAUNCH.md` — full runbook mirroring the process used for the
  main MAINS app's own Play Store effort, adapted for Lite's much simpler
  no-backend/no-billing profile

---

## Sprint 5 — Content accuracy pass ✅ SHIPPED

**Goal:** Make sure the README and marketing copy describe both MAINS Lite
and MAINS itself accurately.

- Reworded the pitch to make clear the user actively steers the
  conversation — early copy read like "AIs talk to each other," which
  undersold that the human is a full participant
- Fixed a real inaccuracy: earlier copy described MAINS as "AIs deliberate
  to converge on an answer," which undersold what MAINS actually is — a
  human-orchestrated infrastructure (single turn-token dispatch, explicit
  pause/resume/intervene, human always makes the binding decision, even
  Klaustrum's AI-to-AI rounds run under a circuit breaker). Rewrote to
  describe this accurately and make clear MAINS Lite reproduces none of it.
- Caught and fixed a self-contradiction an automated review flagged: one
  line claimed "every AI just replies to every message," which directly
  contradicted the page's own claim that you can target a single provider
- Fixed per-provider API key placeholders — all four inputs showed an
  identical, mostly-wrong `sk-...` hint regardless of provider

---

## Sprint 6 — Hosting: lite.mains-ai.app live ✅ SHIPPED

**Goal:** A real hosted instance, not just "clone and run it yourself."

- New Netlify site connected to this repo, deployed via Netlify's Next.js
  Runtime (no `@netlify/plugin-nextjs` needed in `package.json`)
- Custom domain `lite.mains-ai.app` — DNS auto-provisioned since
  `mains-ai.app`'s zone is already Netlify-managed
- `/lite` landing page added on mains-ai.app itself (the main platform's
  own repo, not this one) linking out here
- GitHub repo linked to the Netlify site for auto-deploy on every push to
  `main`

---

## Sprint 7 — Google Play Store submission 🟡 IN PROGRESS

**Goal:** Ship MAINS Lite as an installable Android app via Trusted Web
Activity (TWA), same process as the main MAINS app.

Full runbook: [PLAYSTORE-LAUNCH.md](./PLAYSTORE-LAUNCH.md)

Done:
- PWABuilder run against the live `lite.mains-ai.app`
- First signing-key fingerprint pasted into `assetlinks.json` and
  confirmed live in production
- Screenshots captured (5 desktop + 6 mobile)

Still open:
- [ ] Commit/organize the captured screenshots into the repo
- [ ] Feature graphic (1024×500) — not made yet
- [ ] Upload `.aab` to Play Console → Internal testing → install-test
      checklist
- [ ] Second fingerprint (Play App Signing) → `assetlinks.json` — the step
      everyone misses; without it the installed app shows a browser
      address bar instead of running full-screen
- [ ] Store listing + content declarations (copy pre-drafted in the
      runbook)
- [ ] Possible 12-tester/14-day closed-test window, depending on Play
      developer account age

---

## Sprint 8 — UI polish: header title + input size ✅ SHIPPED

**Goal:** Fix founder-reported visual bugs.

- The persistent chat header (post-onboarding) still read "MAINS Chat" —
  an earlier rename only caught the onboarding screen's heading because it
  used a different CSS class, so a string-match rename missed the header's
  copy
- Message input textarea was a single row (`rows={1}`) — tripled to
  `rows={3}`; no auto-resize logic exists here, so `rows` is the direct
  height control

---

## Sprint 9 — Save to File: cross-device session save/load ✅ SHIPPED

**Goal:** Let a user save the current conversation to a file, and load a
previously saved one back — working identically on desktop, mobile, and
tablet, with zero backend (consistent with everything else in this app).

**What gets saved:** scope card text, full message history (all turns,
labeled by provider), and which providers were active. **Never included:**
API keys — those stay local-only and are never written to an exported
file, full stop.

**Mechanism — plain download/upload, not the File System Access API:**
Use a `Blob` + temporary `<a download>` link for export, and a hidden
`<input type="file">` for import. This is the one approach that works
identically across desktop Chrome/Firefox/Safari *and* mobile Safari/
Android WebView — the newer File System Access API (`showSaveFilePicker`)
isn't supported on iOS Safari or most mobile browsers, so it's the wrong
choice for a "works on mobile/PC/tablet" requirement.

**File format:** JSON, versioned so future changes don't break old exports:
```json
{
  "version": 1,
  "exportedAt": "2026-07-26T12:00:00.000Z",
  "scope": "...",
  "activeProviders": ["openai", "anthropic"],
  "messages": [ { "id": "...", "role": "user", "content": "...", "timestamp": 0 } ]
}
```

**UI entry points (as shipped):** `Save` and `Load` text buttons in the
persistent chat header, next to `Clear`/`About`/`Keys` — not in the provider
toggle row as originally sketched from the founder's screenshot. Session
controls only appear once at least one API key is saved (same gating as
`Clear`), since there's nothing meaningful to save/load before that. `Load`
opens a hidden `<input type="file">` via a ref.

**Scope decisions:**
- Single current-session export/import only — no in-app multi-session
  library/browser UI. Matches the "lite" philosophy; a full session
  manager would be a real feature addition, not a bug-sized change.
- Loading a file **replaces** the current conversation state. If there's
  unsaved conversation already on screen, confirm before overwriting.
- Malformed or foreign JSON must fail with a clear error, not a crash —
  validate `version`/shape before applying.

**Definition of done:**
- [x] "Save Session" downloads a correctly-shaped JSON file with the
      current scope, messages, and active providers — no keys included
- [x] "Load Session" restores scope/messages/toggles from a previously
      saved file, with a confirm-before-overwrite prompt when there's an
      existing non-empty conversation
- [x] Verified: validation logic round-trips a well-formed file and
      rejects wrong version / missing scope / corrupt messages / non-object
      input with a clear message, not a crash; the real `handleLoadFileChange`
      wired to the hidden file input verified end-to-end in a live browser
      session (scope/messages/providers all correctly replaced)
- [ ] Not yet verified on an actual mobile browser (only desktop so far)

**Implementation:** `src/lib/session-file.ts` (`SessionFileV1`,
`parseSessionFile`, `downloadSession`, `readSessionFile`).

---

## Sprint 10 — About page + Keys/About non-destructive navigation ✅ SHIPPED

**Goal:** Give the app an in-app "About" entry point (next to `Keys`) with a
full, scrollable description of MAINS Lite adapted from the
`mains-ai.app/lite` marketing page — and fix a real bug this surfaced: there
was no way to open `Keys` and back out of it without silently recomputing
`activeProviders` from scratch, losing the user's manual provider-toggle
choices even though messages/scope survived.

**State model change:** `page.tsx`'s `showSetup: boolean` became
`view: "chat" | "keys" | "about"`. `messages`/`scope`/`activeProviders` all
still live in the parent `Home` component and are untouched by `view`
changes — switching views never resets conversation state.

**What shipped:**
- `src/components/about-view.tsx` — hero, feature grid, BYOK section,
  self-host/hosted-version section, and a "Want the real thing?" CTA,
  adapted from `lite-content.tsx`'s copy (re-themed with this app's own dark
  Tailwind palette, not the marketing site's CSS-variable classes). Kept:
  the GitHub repo link, the hosted-version link, the MAINS-about and
  MAINS-demo links (rewritten as absolute `https://mains-ai.app/...` URLs
  since they're relative paths on a different origin there). Added: a
  `Privacy policy` link to this app's own `/privacy` route (previously only
  reachable from the Keys screen). Skipped: the marketing site's own
  shared footer (ToS/contact for the main platform) — that was never part
  of `lite-content.tsx`'s own content to begin with, so nothing needed
  stripping.
- `ApiKeySetup` gained an optional `onCancel` prop — renders a `← Back`
  control when passed. The parent only passes it once `hasAnyKey` is true
  (first-time onboarding with zero keys has nowhere sensible to back out
  to). Canceling calls `setView("chat")` directly, without touching `keys`
  or recomputing `activeProviders` — this is the actual fix for the
  state-loss bug described above.
- Header gained an `About` button next to `Keys`, both always visible.
- Auto-incrementing version number on the About page footer: `next.config.js`
  sets `NEXT_PUBLIC_APP_VERSION` to `1.{git rev-list --count HEAD}.0` at
  build time, mirroring the main MAINS repo's own versioning exactly —
  rendered as `© {year} MAINS Lite · v{version}`. Git's commit count only
  ever increases, so there's nothing to remember to bump.

**Verified live:** entering a key → sending a message → opening About →
clicking "Back to chat" → scope text and message history both intact;
same result opening Keys → clicking "← Back". Version string confirmed
rendering correctly (`v1.22.0` as of this commit) in an isolated build —
the first attempt hit a stale-`.next`-cache false negative (see the git
log's own comment in `next.config.mjs` in the main MAINS repo for the same
footgun previously documented there), resolved by building from a clean
scratch copy rather than sharing this repo's dev-server `.next` dir with a
concurrent production build.
