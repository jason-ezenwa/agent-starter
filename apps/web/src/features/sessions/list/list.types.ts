import type { SessionSummary } from '@agent-app/contracts'

export type ListTab = 'active' | 'archived'

export type HomeRecentSessionsProps = { usageLabel?: string }

export type SessionListProps = { tab: ListTab }

export type SessionRowProps = { session: SessionSummary }
