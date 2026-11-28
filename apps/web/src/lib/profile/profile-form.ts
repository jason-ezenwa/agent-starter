import type { ProfileAnswers, ProfileFieldDefinition } from '@agent-app/contracts'
import { PROFILE_FORM_ERRORS, WHOLE_NUMBER } from './profile.constants'
import type { ProfileFormErrors, ProfileFormValues } from './profile.types'

// An empty form: a list for each multi-select, text for the rest.
export function emptyProfileForm(fields: readonly ProfileFieldDefinition[]): ProfileFormValues {
  return Object.fromEntries(fields.map((field) => [field.key, field.kind === 'multi-select' ? [] : '']))
}

function isEmpty(value: string | string[]): boolean {
  return Array.isArray(value) ? value.length === 0 : value.trim() === ''
}

function fieldError(field: ProfileFieldDefinition, value: string | string[]): string | null {
  if (isEmpty(value)) {
    if (!field.required) return null
    if (field.kind === 'select') return PROFILE_FORM_ERRORS.choose
    if (field.kind === 'multi-select') return PROFILE_FORM_ERRORS.chooseSome
    return PROFILE_FORM_ERRORS.required
  }

  switch (field.kind) {
    case 'text':
    case 'textarea':
      return String(value).trim().length > field.maxLength ? PROFILE_FORM_ERRORS.tooLong(field.maxLength) : null
    case 'number': {
      const text = String(value).trim()
      const number = Number(text)
      return WHOLE_NUMBER.test(text) && number >= field.min && number <= field.max ? null : PROFILE_FORM_ERRORS.range(field.min, field.max)
    }
    case 'select':
      return field.options.some((option) => option.value === value) ? null : PROFILE_FORM_ERRORS.choose
    case 'multi-select':
      return value.length > field.maxItems ? PROFILE_FORM_ERRORS.tooMany(field.maxItems) : null
  }
}

// The answers the server takes, or each field's error. Empty optional answers are left out.
export function parseProfileForm(
  fields: readonly ProfileFieldDefinition[],
  values: ProfileFormValues,
): { ok: true; answers: ProfileAnswers } | { ok: false; errors: ProfileFormErrors } {
  const errors: ProfileFormErrors = {}
  const answers: ProfileAnswers = {}

  for (const field of fields) {
    const value = values[field.key] ?? ''
    const error = fieldError(field, value)

    if (error) {
      errors[field.key] = error
      continue
    }

    if (isEmpty(value)) continue
    if (field.kind === 'number') answers[field.key] = Number(String(value).trim())
    else answers[field.key] = Array.isArray(value) ? value : value.trim()
  }

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, answers }
}
