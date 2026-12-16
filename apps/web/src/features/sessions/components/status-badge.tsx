import { Badge } from '@/components/ui/badge'
import { SESSION_STATUS_DISPLAY } from '../sessions.constants'
import type { StatusBadgeProps } from '../sessions.types'

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, variant } = SESSION_STATUS_DISPLAY[status]
  return <Badge variant={variant}>{label}</Badge>
}
