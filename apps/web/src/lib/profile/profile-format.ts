import type { ProfileAnswerValue, ProfileFieldDefinition } from '@agent-app/contracts'

function optionLabel(field: ProfileFieldDefinition, value: string): string {
  if (field.kind !== 'select' && field.kind !== 'multi-select') return value
  return field.options.find((option) => option.value === value)?.label ?? value
}

// An answer as the user reads it: an option's label, not its value. Unanswered shows a dash.
export function formatAnswer(field: ProfileFieldDefinition, value: ProfileAnswerValue | undefined): string {
  if (value === undefined) return '–'
  if (Array.isArray(value)) return value.map((item) => optionLabel(field, item)).join(', ')
  return optionLabel(field, String(value))
}
