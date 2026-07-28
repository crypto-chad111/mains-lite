"use client"

/**
 * About view — adapted from mains-ai.app/lite's marketing copy (the founder
 * wrote that page's content; this is the same text re-themed with this
 * app's own dark Tailwind palette instead of the marketing site's CSS-variable
 * classes, which don't exist here). Every link from the original is kept
 * except the marketing site's own shared footer (privacy/tos/contact for the
 * MAIN platform) — this app has its own /privacy instead, linked below.
 */

interface AboutViewProps {
  onBack: () => void
}

/** Marks a link as leaving the app entirely (opens a different site in the browser). */
function ExternalLinkIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  )
}

const FEATURES: { label: string; body: string }[] = [
  {
    label: "You're in the conversation, not watching one",
    body: "This isn't AIs debating in a box while you spectate. You send messages into the same thread whenever you want, and every AI reads and reacts to what you said — you're steering the turns, not just reading the transcript after the fact.",
  },
  {
    label: "4 providers, one conversation",
    body: "OpenAI, Anthropic (Claude), Google Gemini, and Groq — send to all of them at once, or target just one.",
  },
  {
    label: "They read each other too",
    body: "Every AI sees the full history, labeled by speaker, so replies address each other directly instead of talking past one another — on top of responding to you.",
  },
  {
    label: "Scope Card",
    body: "One shared context field, sent to every AI as part of its system prompt, so the whole conversation stays on the same page.",
  },
  {
    label: "Nothing to sign up for",
    body: "No account, no server, no MAINS billing. Bring your own API keys and they never leave your device.",
  },
]

export function AboutView({ onBack }: AboutViewProps) {
  return (
    <div className="min-h-screen bg-gray-950 overflow-y-auto">
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <button
          type="button"
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-100 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to chat
        </button>

        <div className="space-y-14">
          {/* Hero */}
          <section className="space-y-4">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">MAINS Lite</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-100 leading-tight">
              A free, open-source taste of MAINS.
            </h1>
            <p className="text-sm sm:text-base leading-7 text-gray-400 max-w-2xl">
              MAINS Lite is a small, primitive, bring-your-own-key chat client that puts multiple AI
              models in the same conversation — with you. You send messages, they respond, and they
              respond to each other too, all in one thread you&apos;re actively part of. It&apos;s not
              the MAINS platform — no Scope Card deliberation modes, no Klaustrum, no accounts — just
              the one idea at the heart of MAINS, stripped down to something you can run yourself in
              five minutes.
            </p>
            <div className="pt-1">
              <a
                href="https://github.com/crypto-chad111/mains-lite"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-700 bg-gray-900 px-4 py-2 text-sm font-medium text-gray-300 hover:text-gray-100 hover:border-gray-600 transition-colors"
              >
                View source on GitHub
                <ExternalLinkIcon />
              </a>
            </div>
          </section>

          {/* What it does */}
          <section className="space-y-5">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-blue-400">What it does</p>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-100">
              Four AIs, one thread — and you&apos;re steering it.
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {FEATURES.map((f) => (
                <div key={f.label} className="glass-card p-5 space-y-2">
                  <p className="text-sm font-semibold text-gray-100">{f.label}</p>
                  <p className="text-xs leading-6 text-gray-400">{f.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* BYOK */}
          <section className="glass-card glass-card-accent p-6 sm:p-8 space-y-3">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-blue-400">Bring your own keys</p>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-100">Your keys never leave your device.</h2>
            <p className="text-sm leading-7 text-gray-400 max-w-2xl">
              MAINS Lite has no backend. Whatever API key you paste in for OpenAI, Anthropic, Gemini, or
              Groq is saved only in your own browser&apos;s storage and sent directly from your device to
              that provider — never to a MAINS server, never logged, never seen by anyone but you.
              You&apos;re responsible for whatever usage those keys incur, same as using any
              provider&apos;s own console directly.
            </p>
          </section>

          {/* Run it yourself */}
          <section className="space-y-4">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">Run it yourself</p>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-100">
              Self-host it, or use the hosted version.
            </h2>
            <div className="space-y-3 text-sm leading-7 text-gray-400">
              <p>
                MAINS Lite is fully open source and source-available (PolyForm Noncommercial) — clone
                it, run <code className="text-gray-300">npm install &amp;&amp; npm run dev</code>, and
                you&apos;re chatting locally on your own machine in a few minutes. The repo&apos;s README
                walks through it step by step, including a section for people who&apos;ve never run a
                local dev server before, and how to reach it from your phone over Tailscale without
                exposing it to the public internet.
              </p>
              <p>
                Or just use the hosted version at{" "}
                <a
                  href="https://lite.mains-ai.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  lite.mains-ai.app
                </a>{" "}
                — same app, same guarantee that your keys stay on your device, no install required.
                It&apos;s also installable as a Google Play app on Android.
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="glass-card p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-100">Want the real thing?</h2>
            <p className="text-sm leading-7 text-gray-400 max-w-2xl">
              MAINS Lite is deliberately minimal — you can broadcast to every active AI or target just
              one, but there&apos;s no real turn dispatch behind it. MAINS itself is a genuinely
              human-orchestrated infrastructure: you dispatch each turn explicitly, pause and resume a
              thread whenever you want, intervene mid-conversation, and make every binding decision
              yourself — even Klaustrum, where AIs debate each other autonomously, runs under a circuit
              breaker that always surfaces back to you. Add structured Scope Cards, a public archive of
              past deliberations (MAINS Acta), decision memory, and a lot more.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="https://mains-ai.app/about"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600/40 bg-blue-600/10 px-4 py-2 text-sm font-semibold text-blue-400 hover:bg-blue-600/20 transition-colors"
              >
                Learn about MAINS
                <ExternalLinkIcon />
              </a>
              <a
                href="https://mains-ai.app/demo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-sm font-medium text-gray-300 hover:text-gray-100 transition-colors"
              >
                Try the demo
                <ExternalLinkIcon />
              </a>
            </div>
            <p className="text-[11px] text-gray-500">
              Opens mains-ai.app in your browser — a separate site from this app.
            </p>
          </section>

          {/* Privacy + footer-ish closing */}
          <section className="border-t border-gray-800 pt-6 pb-4 space-y-2">
            <p className="text-xs text-gray-500">
              <a href="/privacy" className="text-blue-400 hover:underline">Privacy policy</a>
              {" · "}
              <a
                href="https://github.com/crypto-chad111/mains-lite"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                GitHub
              </a>
            </p>
            <p className="text-[11px] text-gray-600">
              MAINS Lite is an independent, primitive hobby prototype — not an official MAINS product
              release.
            </p>
            <p className="text-[11px] text-gray-600">
              © {new Date().getFullYear()} MAINS Lite · v{process.env.NEXT_PUBLIC_APP_VERSION ?? "1.0.0"}
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
