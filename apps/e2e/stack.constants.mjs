import { fileURLToPath } from 'node:url'

export const API_PORT = 3100
export const WEB_PORT = 4173
export const API_URL = `http://localhost:${API_PORT}`
export const WEB_URL = `http://localhost:${WEB_PORT}`

// Where the fake Resend writes each email, one JSON file per message.
export const OUTBOX_DIR = fileURLToPath(new URL('./.outbox/', import.meta.url))

// The agent's whole first turn: save a note, then say so.
export const NOTE = { name: 'Dinner ideas', body: 'Lentil soup and a tray of roast vegetables.' }
export const AGENT_REPLY = 'I saved your note.'
