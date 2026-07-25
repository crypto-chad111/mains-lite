export const metadata = {
  title: "Privacy — MAINS Lite",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 px-4 py-12">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold">Privacy Policy</h1>
        <p className="text-sm text-gray-500">Last updated: 2026-07-25</p>

        <p>
          MAINS Lite has no server, no accounts, and no analytics. There is
          nothing for us to collect, because nothing you do in this app is
          ever sent to us.
        </p>

        <h2 className="text-lg font-semibold text-gray-100 mt-8">API keys</h2>
        <p>
          Any API key you enter (OpenAI, Anthropic, Gemini, Groq) is saved
          only in your browser&apos;s <code className="text-gray-300">localStorage</code>,
          on your own device. It is never transmitted to any MAINS-controlled
          server.
        </p>

        <h2 className="text-lg font-semibold text-gray-100 mt-8">Conversation content</h2>
        <p>
          When you send a message, it is sent directly from your device to
          the AI provider(s) you&apos;ve configured, using your own API key.
          That request never passes through a MAINS server — this app has
          none. Each provider&apos;s handling of your data is governed by
          that provider&apos;s own privacy policy, not this one:
        </p>
        <ul className="list-disc list-inside space-y-1 text-gray-300">
          <li><a className="text-blue-400 hover:underline" href="https://openai.com/policies/privacy-policy" target="_blank" rel="noopener noreferrer">OpenAI Privacy Policy</a></li>
          <li><a className="text-blue-400 hover:underline" href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">Anthropic Privacy Policy</a></li>
          <li><a className="text-blue-400 hover:underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a></li>
          <li><a className="text-blue-400 hover:underline" href="https://groq.com/privacy-policy/" target="_blank" rel="noopener noreferrer">Groq Privacy Policy</a></li>
        </ul>

        <h2 className="text-lg font-semibold text-gray-100 mt-8">What we don&apos;t do</h2>
        <p>
          No accounts, no tracking scripts, no analytics, no cookies, no
          server-side logs of your keys or messages — because there is no
          server. This app is open source; you can read exactly what it does
          at{" "}
          <a className="text-blue-400 hover:underline" href="https://github.com/crypto-chad111/mains-lite" target="_blank" rel="noopener noreferrer">
            github.com/crypto-chad111/mains-lite
          </a>.
        </p>

        <h2 className="text-lg font-semibold text-gray-100 mt-8">Deleting your data</h2>
        <p>
          Clear your browser&apos;s site data for this app, or use the
          &quot;Clear&quot; and &quot;Keys&quot; controls in the app itself.
          Since everything lives only in your browser, deleting it there
          deletes it everywhere.
        </p>

        <h2 className="text-lg font-semibold text-gray-100 mt-8">Contact</h2>
        <p>
          Questions or concerns? Open an issue at{" "}
          <a className="text-blue-400 hover:underline" href="https://github.com/crypto-chad111/mains-lite/issues" target="_blank" rel="noopener noreferrer">
            github.com/crypto-chad111/mains-lite/issues
          </a>.
        </p>
      </div>
    </div>
  )
}
