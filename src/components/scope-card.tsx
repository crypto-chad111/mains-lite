"use client"

interface ScopeCardProps {
  value: string
  onChange: (value: string) => void
}

export default function ScopeCard({ value, onChange }: ScopeCardProps) {
  return (
    <div className="rounded-xl border border-amber-800/40 bg-gray-900 p-4">
      <label className="flex items-center gap-2 text-sm font-medium text-amber-400 mb-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Scope Card — conversation context
      </label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Optional: describe the context, goal, or persona for this conversation..."
        rows={2}
        className="w-full resize-none rounded-lg border border-amber-800/40 bg-gray-800 text-gray-100 px-3 py-2 text-sm placeholder:text-gray-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
      />
    </div>
  )
}
