import type { SessionErrorCode } from '@agent-app/contracts'
import type { UIMessage } from 'ai'
import type { ComposerStatus } from '@/components/session/session.types'
import type { DocumentAnnouncement, ToolStep as ToolStepData } from '../sessions.types'
import type { CHAT_ERRORS } from './chat.constants'

// The server's codes, plus `failed` for anything else.
export type TurnErrorCode = SessionErrorCode | 'failed'

export type ChatErrorCode = keyof typeof CHAT_ERRORS

// A message the server refused, put back in the composer. `declined`: the agent declined to answer it.
export type UnsentDraft = { text: string; key: string; declined?: boolean }

// Router state for a session page. `startTurn`: the session was just started, so the page answers its first message.
export type SessionPageState = { startTurn?: boolean }

// The composer's state, with why it is closed: archived, or at the message limit.
export type SessionComposerState = Exclude<ComposerStatus, 'closed'> | 'archived' | 'limit'

export type DocumentCardProps = {
  activeDocumentId: string | null
  onOpenDocument: (document: DocumentAnnouncement) => void
}

// A session's conversation and what can be done to it, as the session page draws it.
export type SessionChatState = {
  messages: UIMessage[]
  busy: boolean
  waiting: boolean
  error: ChatErrorCode | null
  unsent: UnsentDraft | null
  send: (text: string) => void
  retry: () => void
  canStop: boolean
  stopping: boolean
  stop: () => Promise<void>
}

export type AgentStepProps = { step: ToolStepData }

export type AgentStepsProps = { steps: ToolStepData[] }

export type SessionComposerProps = {
  state: SessionComposerState
  messageLimit: number
  draft?: string
  onSend: (text: string) => void
  onStop: () => void
}

export type AgentReplyProps = DocumentCardProps & { message: UIMessage; live: boolean }

export type TurnErrorProps = { error: ChatErrorCode; onRetry: () => void }

export type SessionConversationProps = DocumentCardProps & {
  messages: UIMessage[]
  // A reply is on its way, here or from a turn started elsewhere.
  working: boolean
  error: ChatErrorCode | null
  onRetry: () => void
}

export type ErrorResponseBody = { code?: unknown }
