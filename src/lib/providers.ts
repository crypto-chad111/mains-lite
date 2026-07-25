export type ProviderId = "openai" | "anthropic" | "gemini" | "groq"

export interface ProviderConfig {
  id: ProviderId
  label: string
  color: string
  defaultModel: string
  /** Example prefix for this provider's API keys, shown as input placeholder text. */
  keyHint: string
}

export const PROVIDERS: ProviderConfig[] = [
  { id: "openai", label: "OpenAI", color: "var(--ai-openai)", defaultModel: "gpt-4o-mini", keyHint: "sk-..." },
  { id: "anthropic", label: "Anthropic", color: "var(--ai-anthropic)", defaultModel: "claude-haiku-4-5-20251001", keyHint: "sk-ant-..." },
  { id: "gemini", label: "Gemini", color: "var(--ai-gemini)", defaultModel: "gemini-flash-latest", keyHint: "AIza... or AQ..." },
  { id: "groq", label: "Groq", color: "var(--ai-groq)", defaultModel: "llama-3.3-70b-versatile", keyHint: "gsk_..." },
]

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  providerId?: ProviderId
  timestamp: number
}

export interface ApiKeyMap {
  openai: string
  anthropic: string
  gemini: string
  groq: string
}

const STORAGE_KEY = "mains-chat-keys"

export function loadKeys(): ApiKeyMap {
  if (typeof window === "undefined") return { openai: "", anthropic: "", gemini: "", groq: "" }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : { openai: "", anthropic: "", gemini: "", groq: "" }
  } catch {
    return { openai: "", anthropic: "", gemini: "", groq: "" }
  }
}

export function saveKeys(keys: ApiKeyMap): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(keys))
}

function buildSystemPrompt(scope: string): string {
  const base = "You are participating in a multi-AI conversation alongside other AI models. Your own prior replies appear as your assistant turns. Every other participant's messages (the human user and the other AIs) appear as incoming messages prefixed with their name in brackets, e.g. \"[OpenAI]: ...\" or \"[User]: ...\", since only your own output can be represented as your assistant turn. Read all of them carefully, address other participants by name when relevant, and keep your responses concise and helpful."
  return scope ? `${base}\n\nConversation scope: ${scope}` : base
}

interface ChatTurn {
  role: "user" | "assistant"
  content: string
}

function toChatTurns(messages: Message[], selfId: ProviderId): ChatTurn[] {
  const turns = messages.map((m): ChatTurn => {
    if (m.role === "assistant" && m.providerId === selfId) {
      return { role: "assistant", content: m.content }
    }
    if (m.role === "user") {
      return { role: "user", content: `[User]: ${m.content}` }
    }
    const provider = m.providerId ? PROVIDERS.find(p => p.id === m.providerId) : null
    return { role: "user", content: `[${provider?.label ?? "AI"}]: ${m.content}` }
  })

  // Anthropic and Gemini require strictly alternating user/assistant turns —
  // merge consecutive same-role turns (e.g. the human + another AI both map to "user").
  const merged: ChatTurn[] = []
  for (const turn of turns) {
    const prev = merged[merged.length - 1]
    if (prev && prev.role === turn.role) {
      prev.content += `\n\n${turn.content}`
    } else {
      merged.push({ ...turn })
    }
  }
  return merged
}

async function callOpenAI(apiKey: string, messages: Message[], scope: string, model: string): Promise<string> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: buildSystemPrompt(scope) },
        ...toChatTurns(messages, "openai"),
      ],
    }),
  })
  if (!res.ok) throw new Error(`OpenAI: ${res.status} ${await res.text()}`)
  const data = await res.json()
  return data.choices?.[0]?.message?.content ?? ""
}

async function callAnthropic(apiKey: string, messages: Message[], scope: string, model: string): Promise<string> {
  const msgs = toChatTurns(messages, "anthropic")
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model,
      max_tokens: 1024,
      system: buildSystemPrompt(scope),
      messages: msgs,
    }),
  })
  if (!res.ok) throw new Error(`Anthropic: ${res.status} ${await res.text()}`)
  const data = await res.json()
  return data.content?.[0]?.text ?? ""
}

async function callGemini(apiKey: string, messages: Message[], scope: string, model: string): Promise<string> {
  const turns = toChatTurns(messages, "gemini")
  const contents = turns.map(t => ({
    role: t.role === "assistant" ? "model" : "user",
    parts: [{ text: t.content }],
  }))

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents,
      systemInstruction: buildSystemPrompt(scope)
        ? { parts: [{ text: buildSystemPrompt(scope) }] }
        : undefined,
    }),
  })
  if (!res.ok) throw new Error(`Gemini: ${res.status} ${await res.text()}`)
  const data = await res.json()
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? ""
}

async function callGroq(apiKey: string, messages: Message[], scope: string, model: string): Promise<string> {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: buildSystemPrompt(scope) },
        ...toChatTurns(messages, "groq"),
      ],
    }),
  })
  if (!res.ok) throw new Error(`Groq: ${res.status} ${await res.text()}`)
  const data = await res.json()
  return data.choices?.[0]?.message?.content ?? ""
}

const providerApiCall: Record<ProviderId, (key: string, msgs: Message[], scope: string, model: string) => Promise<string>> = {
  openai: callOpenAI,
  anthropic: callAnthropic,
  gemini: callGemini,
  groq: callGroq,
}

export async function dispatchToProvider(
  providerId: ProviderId,
  apiKey: string,
  messages: Message[],
  scope: string,
  model?: string,
): Promise<string> {
  const config = PROVIDERS.find(p => p.id === providerId)
  if (!config) throw new Error(`Unknown provider: ${providerId}`)
  return providerApiCall[providerId](apiKey, messages, scope, model ?? config.defaultModel)
}
