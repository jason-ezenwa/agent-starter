import type { DocumentKind, NoteDocumentResponse } from '@agent-app/contracts'
import type { DocumentAnnouncement } from '../sessions.types'
import type { ReactNode } from 'react'

// What a panel tab shows: its name heads the tab.
export type OpenDocument = { kind: DocumentKind; id: string; name: string }

// The output panel's tabs: one per document kind.
export type OutputTab = DocumentKind

export type DocumentCardItemProps = {
  document: DocumentAnnouncement
  active: boolean
  onOpen: () => void
}

export type DocumentContentProps = { sessionId: string; document: OpenDocument }

export type DocumentPanelProps = {
  sessionId: string
  tab: OutputTab
  // The document each tab shows: the one opened from a card, else the newest of its kind.
  documents: Partial<Record<DocumentKind, OpenDocument>>
  onTabChange: (tab: OutputTab) => void
  bar: ReactNode
  children?: ReactNode
}

export type DocumentTabsProps = { children?: ReactNode }

export type DocumentTabsFullWidthProps = { children?: ReactNode }

export type NoteViewProps = { note: NoteDocumentResponse }

export type PinnedDocument = { document: OpenDocument; newestWhenOpened: string | undefined }
