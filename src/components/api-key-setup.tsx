"use client"

import { useState, useEffect } from "react"
import { PROVIDERS, type ApiKeyMap, loadKeys, saveKeys } from "@/lib/providers"

interface ApiKeySetupProps {
  onSaved: () => void
  onCancel?: () => void
}

export default function ApiKeySetup({ onSaved, onCancel }: ApiKeySetupProps) {
  const [keys, setKeys] = useState<ApiKeyMap>({ openai: "", anthropic: "", gemini: "", groq: "" })
  const [showKeys, setShowKeys] = useState(false)

  useEffect(() => {
    setKeys(loadKeys())
  }, [])

  const hasAnyKey = Object.values(keys).some(k => k.trim().length > 0)

  const updateKey = (providerId: keyof ApiKeyMap, value: string) => {
    setKeys(prev => ({ ...prev, [providerId]: value }))
  }

  const handleSave = () => {
    saveKeys(keys)
    onSaved()
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {onCancel && (
            <button
              onClick={onCancel}
              className="text-xs text-gray-500 hover:text-gray-300 -ml-1 px-1"
              aria-label="Back to chat"
            >
              ← Back
            </button>
          )}
          <h2 className="text-lg font-semibold text-gray-100">API Keys</h2>
        </div>
        <button
          onClick={() => setShowKeys(!showKeys)}
          className="text-xs text-gray-500 hover:text-gray-300"
        >
          {showKeys ? "Hide" : "Show"} keys
        </button>
      </div>

      <div className="space-y-3">
        {PROVIDERS.map(p => (
          <div key={p.id}>
            <label className="block text-sm font-medium text-gray-300 mb-1 capitalize">
              {p.label}
            </label>
            <input
              type={showKeys ? "text" : "password"}
              value={keys[p.id]}
              onChange={e => updateKey(p.id, e.target.value)}
              placeholder={`${p.keyHint} (${p.label} API key)`}
              className="block w-full rounded-lg border border-gray-700 bg-gray-800 text-gray-100 placeholder:text-gray-500 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
            />
          </div>
        ))}
      </div>

      <button
        onClick={handleSave}
        disabled={!hasAnyKey}
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        {hasAnyKey ? "Save Keys & Start Chatting" : "Enter at least one API key"}
      </button>

      <p className="text-xs text-gray-500 text-center">
        Keys are stored only in your browser&apos;s local storage. Never sent to any server.{" "}
        <a href="/privacy" className="text-gray-400 hover:text-gray-300 underline">Privacy policy</a>
      </p>
    </div>
  )
}
