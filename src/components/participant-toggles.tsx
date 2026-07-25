"use client"

import { PROVIDERS, type ProviderId, type ApiKeyMap } from "@/lib/providers"

interface ParticipantTogglesProps {
  activeProviders: Set<ProviderId>
  onToggle: (id: ProviderId) => void
  keys: ApiKeyMap
}

export default function ParticipantToggles({ activeProviders, onToggle, keys }: ParticipantTogglesProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {PROVIDERS.map(p => {
        const hasKey = keys[p.id].trim().length > 0
        const isActive = activeProviders.has(p.id)
        return (
          <button
            key={p.id}
            onClick={() => hasKey && onToggle(p.id)}
            disabled={!hasKey}
            className={`
              inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium
              transition-all border
              ${isActive
                ? "text-white shadow-sm"
                : "text-gray-400 border-gray-700 bg-gray-800"}
              ${!hasKey ? "opacity-30 cursor-not-allowed" : "cursor-pointer"}
            `}
            style={{
              backgroundColor: isActive ? p.color : undefined,
              borderColor: isActive ? p.color : undefined,
            }}
            title={!hasKey ? `Add ${p.label} API key first` : isActive ? `Click to remove ${p.label}` : `Click to add ${p.label}`}
          >
            {isActive && (
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
            {p.label}
          </button>
        )
      })}
    </div>
  )
}
