import type { DocumentKind, DocumentResponse, SavedDocumentRef, SessionDetail, SessionStatus, UsageCount } from '@agent-app/contracts'
import type { UIMessage } from 'ai'
import type { VariantProps } from 'class-variance-authority'
import type { badgeVariants } from '@/components/ui/badge'
import type { IconComponent } from '@/components/session/session.types'
import type { SessionChatState } from './chat/chat.types'

export type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>['variant']>

// One tool call, as the chat draws it.
export type ToolStep = {
  id: string
  icon: IconComponent
  label: string
  note: string | null
  running: boolean
  // Errored, or cut off when its reply stopped.
  unfinished: boolean
}

// A saved document announced in a tool output, with where it was announced.
export type DocumentAnnouncement = SavedDocumentRef & { messageId: string }

// A run of consecutive parts in one assistant message. The documents a run of steps saved follow it.
export type MessageBlock =
  | { kind: 'text'; key: string; text: string }
  | { kind: 'steps'; key: string; steps: ToolStep[] }
  | { kind: 'documents'; key: string; documents: DocumentAnnouncement[] }

export type Part = UIMessage['parts'][number]
export type ToolPart = Extract<Part, { toolCallId: string }>

export type SubmitErrorProps = { error: unknown }

export type NewSessionFormProps = { usageLabel?: string }

export type SessionMenuProps = { sessionId: string; archived: boolean }

export type SessionViewProps = { session: SessionDetail; fresh: boolean }

export type SessionScreenProps = { session: SessionDetail; chat: SessionChatState }

export type StatusBadgeProps = { status: SessionStatus }

export type UsageCountMeterProps = { label: string; usage: UsageCount }

export type DocumentOfKind<Kind extends DocumentKind> = Extract<DocumentResponse, { kind: Kind }>
