"use client"

import { type Message, PROVIDERS } from "@/lib/providers"

interface ChatMessageProps {
  message: Message
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user"
  const provider = message.providerId ? PROVIDERS.find(p => p.id === message.providerId) : null

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className={`
          max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-2.5
          ${isUser
            ? "bg-blue-600 text-white rounded-br-md"
            : "bg-gray-800 border border-gray-700 text-gray-100 rounded-bl-md shadow-sm"}
        `}
        style={!isUser && provider ? { borderLeftColor: provider.color, borderLeftWidth: 3 } : undefined}
      >
        {!isUser && provider && (
          <div className="flex items-center gap-1.5 mb-1">
            <span
              className="w-2 h-2 rounded-full inline-block"
              style={{ backgroundColor: provider.color }}
            />
            <span className="text-xs font-semibold" style={{ color: provider.color }}>
              {provider.label}
            </span>
          </div>
        )}
        <div className="text-sm whitespace-pre-wrap break-words leading-relaxed">
          {message.content}
        </div>
        <div className={`text-[10px] mt-1 ${isUser ? "text-blue-200" : "text-gray-500"}`}>
          {new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>
    </div>
  )
}
