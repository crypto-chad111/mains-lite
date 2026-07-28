"use client"

import { useState, useCallback, useMemo, useEffect, useRef } from "react"
import { type Message, type ProviderId, type ApiKeyMap, PROVIDERS, loadKeys, dispatchToProvider } from "@/lib/providers"
import { downloadSession, readSessionFile } from "@/lib/session-file"
import ApiKeySetup from "@/components/api-key-setup"
import ScopeCard from "@/components/scope-card"
import ParticipantToggles from "@/components/participant-toggles"
import ChatArea from "@/components/chat-area"
import MessageInput from "@/components/message-input"
import { AboutView } from "@/components/about-view"

let messageCounter = 0

function makeId(): string {
  messageCounter += 1
  return `msg-${Date.now()}-${messageCounter}`
}

export default function Home() {
  const [keys, setKeys] = useState<ApiKeyMap>({ openai: "", anthropic: "", gemini: "", groq: "" })
  const [view, setView] = useState<"chat" | "keys" | "about">("keys")
  const [scope, setScope] = useState("")
  const [activeProviders, setActiveProviders] = useState<Set<ProviderId>>(new Set())
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const saved = loadKeys()
    setKeys(saved)
    setView(Object.values(saved).some(k => k.trim().length > 0) ? "chat" : "keys")
  }, [])

  const hasAnyKey = useMemo(() => Object.values(keys).some(k => k.trim().length > 0), [keys])

  const handleKeysSaved = useCallback(() => {
    const saved = loadKeys()
    setKeys(saved)
    setView("chat")
    const initialActive = new Set<ProviderId>()
    for (const p of PROVIDERS) {
      if (saved[p.id].trim().length > 0) initialActive.add(p.id)
    }
    setActiveProviders(initialActive)
  }, [])

  const handleCancelKeys = useCallback(() => {
    setView("chat")
  }, [])

  const handleSaveSession = useCallback(() => {
    downloadSession(scope, Array.from(activeProviders), messages)
  }, [scope, activeProviders, messages])

  const handleLoadClick = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const handleLoadFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ""
    if (!file) return

    if (messages.length > 0 && !window.confirm("Loading a session replaces your current conversation. Continue?")) {
      return
    }

    try {
      const session = await readSessionFile(file)
      setScope(session.scope)
      setActiveProviders(new Set(session.activeProviders))
      setMessages(session.messages)
    } catch (err) {
      window.alert(err instanceof Error ? err.message : "Couldn't load that session file.")
    }
  }, [messages])

  const toggleProvider = useCallback((id: ProviderId) => {
    setActiveProviders(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const handleSend = useCallback(async (text: string, targetProvider?: ProviderId) => {
    const userMsg: Message = {
      id: makeId(),
      role: "user",
      content: text,
      timestamp: Date.now(),
    }

    const targets = targetProvider
      ? [targetProvider]
      : Array.from(activeProviders)

    if (targets.length === 0) return

    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    const results = await Promise.allSettled(
      targets.map(async providerId => {
        const apiKey = keys[providerId]
        if (!apiKey) throw new Error(`No API key for ${providerId}`)
        const allMsgs = [...messages, userMsg]
        const content = await dispatchToProvider(providerId, apiKey, allMsgs, scope)
        return { providerId, content }
      }),
    )

    const newMessages: Message[] = []
    for (const result of results) {
      if (result.status === "fulfilled") {
        newMessages.push({
          id: makeId(),
          role: "assistant",
          content: result.value.content,
          providerId: result.value.providerId,
          timestamp: Date.now(),
        })
      } else {
        newMessages.push({
          id: makeId(),
          role: "assistant",
          content: `Error: ${result.reason?.message ?? "Unknown error"}`,
          providerId: "unknown" as ProviderId,
          timestamp: Date.now(),
        })
      }
    }

    setMessages(prev => [...prev, ...newMessages])
    setLoading(false)
  }, [activeProviders, keys, messages, scope])

  if (view === "keys") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 to-gray-900 p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-100">MAINS Lite</h1>
            <p className="text-sm text-gray-500 mt-1">Unified Multi-AI Dispatch</p>
          </div>
          <div className="rounded-2xl bg-gray-900 p-6 shadow-lg border border-gray-800">
            <ApiKeySetup onSaved={handleKeysSaved} onCancel={hasAnyKey ? handleCancelKeys : undefined} />
          </div>
        </div>
      </div>
    )
  }

  if (view === "about") {
    return <AboutView onBack={() => setView("chat")} />
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-950">
      <header className="bg-gray-900 border-b border-gray-800 px-4 py-3 shrink-0">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-y-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-sm shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-bold text-gray-100 whitespace-nowrap">MAINS Lite</h1>
              <p className="text-[11px] text-gray-500 whitespace-nowrap">Multi-AI Dispatch</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-x-1.5 gap-y-1">
            {hasAnyKey && (
              <>
                <button
                  onClick={() => {
                    setMessages([])
                    setScope("")
                    setActiveProviders(new Set())
                  }}
                  className="text-xs text-gray-500 hover:text-red-400 transition-colors px-2 py-1"
                >
                  Clear
                </button>
                <button
                  onClick={handleSaveSession}
                  disabled={messages.length === 0 && scope.trim().length === 0}
                  className="text-xs text-gray-500 hover:text-gray-100 transition-colors px-2 py-1 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-gray-500"
                >
                  Save
                </button>
                <button
                  onClick={handleLoadClick}
                  className="text-xs text-gray-500 hover:text-gray-100 transition-colors px-2 py-1"
                >
                  Load
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleLoadFileChange}
                  className="hidden"
                />
              </>
            )}
            <button
              onClick={() => setView("about")}
              className="rounded-lg border border-gray-700 px-3 py-1.5 text-xs font-medium text-gray-300 hover:bg-gray-800 transition-colors"
            >
              About
            </button>
            <button
              onClick={() => setView("keys")}
              className="rounded-lg border border-gray-700 px-3 py-1.5 text-xs font-medium text-gray-300 hover:bg-gray-800 transition-colors"
            >
              Keys
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col">
        <div className="shrink-0 space-y-3 px-4 pt-4 pb-2">
          {hasAnyKey && (
            <ParticipantToggles activeProviders={activeProviders} onToggle={toggleProvider} keys={keys} />
          )}
          <ScopeCard value={scope} onChange={setScope} />
        </div>

        <ChatArea messages={messages} loading={loading} />

        <div className="shrink-0">
          <MessageInput
            onSend={handleSend}
            disabled={loading}
            hasActiveProviders={activeProviders.size > 0}
          />
        </div>
      </div>
    </div>
  )
}
