"use client"

import { useState } from "react"
import { PROVIDERS, type ProviderId } from "@/lib/providers"

interface MessageInputProps {
  onSend: (text: string, targetProvider?: ProviderId) => void
  disabled: boolean
  hasActiveProviders: boolean
}

export default function MessageInput({ onSend, disabled, hasActiveProviders }: MessageInputProps) {
  const [text, setText] = useState("")

  const handleSend = (targetProvider?: ProviderId) => {
    const trimmed = text.trim()
    if (!trimmed || disabled) return
    onSend(trimmed, targetProvider)
    setText("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const canSend = text.trim().length > 0 && !disabled && hasActiveProviders

  return (
    <div className="border-t border-gray-800 bg-gray-900 px-4 py-3">
      <div className="flex items-end gap-2">
        <div className="flex-1 relative">
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={hasActiveProviders ? "Type a message... (Enter to send, Shift+Enter for new line)" : "Toggle at least one AI above to start chatting"}
            rows={1}
            disabled={disabled || !hasActiveProviders}
            className="block w-full rounded-xl border border-gray-700 bg-gray-800 text-gray-100 placeholder:text-gray-500 px-4 py-2.5 text-sm resize-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none disabled:bg-gray-900 disabled:text-gray-600"
          />
        </div>

        <button
          onClick={() => handleSend()}
          disabled={!canSend}
          className="rounded-xl bg-blue-600 p-2.5 text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
          title="Send to all active AIs"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mt-2">
        {PROVIDERS.filter(p => hasActiveProviders).map(p => (
          <button
            key={p.id}
            onClick={() => handleSend(p.id)}
            disabled={!canSend}
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-white disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
            style={{ backgroundColor: p.color }}
            title={`Send to ${p.label} only`}
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            {p.label}
          </button>
        ))}
      </div>
    </div>
  )
}
