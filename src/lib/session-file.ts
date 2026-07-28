import type { Message, ProviderId } from "./providers"

/**
 * Session save/load — BUILD-PLAN.md Sprint 9. Plain download/upload via a
 * Blob + temporary <a download> link and a hidden <input type="file">, not
 * the File System Access API — that API isn't supported on mobile Safari,
 * and "works on mobile/PC/tablet" is the actual requirement here.
 *
 * Never includes API keys. Versioned so a future format change doesn't
 * silently corrupt an older saved file.
 */

export interface SessionFileV1 {
  version: 1
  exportedAt: string
  scope: string
  activeProviders: ProviderId[]
  messages: Message[]
}

function isMessage(v: unknown): v is Message {
  if (!v || typeof v !== "object") return false
  const m = v as Record<string, unknown>
  return (
    typeof m.id === "string" &&
    (m.role === "user" || m.role === "assistant") &&
    typeof m.content === "string" &&
    typeof m.timestamp === "number"
  )
}

/** Validates and narrows an arbitrary parsed JSON value into a SessionFileV1. Throws with a message safe to show the user. */
export function parseSessionFile(raw: unknown): SessionFileV1 {
  if (!raw || typeof raw !== "object") {
    throw new Error("This doesn't look like a MAINS Lite session file.")
  }
  const obj = raw as Record<string, unknown>
  if (obj.version !== 1) {
    throw new Error("Unrecognized session file version.")
  }
  if (typeof obj.scope !== "string") {
    throw new Error("Session file is missing its scope text.")
  }
  if (!Array.isArray(obj.activeProviders) || !obj.activeProviders.every((p) => typeof p === "string")) {
    throw new Error("Session file has an invalid participant list.")
  }
  if (!Array.isArray(obj.messages) || !obj.messages.every(isMessage)) {
    throw new Error("Session file has invalid or corrupted messages.")
  }
  return {
    version: 1,
    exportedAt: typeof obj.exportedAt === "string" ? obj.exportedAt : new Date().toISOString(),
    scope: obj.scope,
    activeProviders: obj.activeProviders as ProviderId[],
    messages: obj.messages as Message[],
  }
}

/** Triggers a browser download of the current session as a JSON file. */
export function downloadSession(scope: string, activeProviders: ProviderId[], messages: Message[]): void {
  const session: SessionFileV1 = {
    version: 1,
    exportedAt: new Date().toISOString(),
    scope,
    activeProviders,
    messages,
  }
  const blob = new Blob([JSON.stringify(session, null, 2)], { type: "application/json" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  const stamp = session.exportedAt.replace(/[:.]/g, "-")
  a.href = url
  a.download = `mains-lite-session-${stamp}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

/** Reads a File (from an <input type="file"> pick) and returns a validated SessionFileV1. Rejects on invalid JSON or shape. */
export function readSessionFile(file: File): Promise<SessionFileV1> {
  return file.text().then((text) => {
    let parsed: unknown
    try {
      parsed = JSON.parse(text)
    } catch {
      throw new Error("That file isn't valid JSON.")
    }
    return parseSessionFile(parsed)
  })
}
