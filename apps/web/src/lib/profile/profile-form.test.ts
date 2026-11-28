import type { ProfileFieldDefinition } from '@agent-app/contracts'
import { describe, expect, it } from 'vitest'
import { formatAnswer } from './profile-format'
import { emptyProfileForm, parseProfileForm } from './profile-form'

const FIELDS: readonly ProfileFieldDefinition[] = [
  { key: 'role', kind: 'text', label: 'Role', required: true, maxLength: 10 },
  { key: 'bio', kind: 'textarea', label: 'Bio', required: false, maxLength: 20 },
  { key: 'years', kind: 'number', label: 'Years', required: true, min: 0, max: 60 },
  {
    key: 'level',
    kind: 'select',
    label: 'Level',
    required: true,
    options: [
      { value: 'new', label: 'New' },
      { value: 'pro', label: 'Pro' },
    ],
  },
  {
    key: 'topics',
    kind: 'multi-select',
    label: 'Topics',
    required: true,
    maxItems: 2,
    options: [
      { value: 'a', label: 'A' },
      { value: 'b', label: 'B' },
      { value: 'c', label: 'C' },
    ],
  },
]

describe('parseProfileForm', () => {
  it('turns the form into answers: trimmed, numbers parsed, empty optional answers left out', () => {
    const result = parseProfileForm(FIELDS, { role: ' Designer ', bio: '  ', years: '6', level: 'pro', topics: ['a', 'b'] })

    expect(result).toEqual({ ok: true, answers: { role: 'Designer', years: 6, level: 'pro', topics: ['a', 'b'] } })
  })

  it('names what each required question is missing', () => {
    const result = parseProfileForm(FIELDS, emptyProfileForm(FIELDS))

    expect(result).toEqual({
      ok: false,
      errors: { role: 'Answer this question', years: 'Answer this question', level: 'Choose an option', topics: 'Choose at least one' },
    })
  })

  it('refuses answers over their limits', () => {
    const result = parseProfileForm(FIELDS, { role: 'A much longer role', bio: '', years: '61', level: 'boss', topics: ['a', 'b', 'c'] })

    expect(result).toEqual({
      ok: false,
      errors: {
        role: 'Use 10 characters or fewer',
        years: 'Use a whole number from 0 to 60',
        level: 'Choose an option',
        topics: 'Choose up to 2',
      },
    })
  })

  it('refuses a number with a fraction', () => {
    expect(parseProfileForm(FIELDS, { role: 'A', years: '2.5', level: 'new', topics: ['a'] })).toMatchObject({ ok: false, errors: { years: expect.any(String) } })
  })
})

describe('formatAnswer', () => {
  it('shows option labels, lists joined, and a dash when unanswered', () => {
    expect(formatAnswer(FIELDS[3], 'pro')).toBe('Pro')
    expect(formatAnswer(FIELDS[4], ['a', 'c'])).toBe('A, C')
    expect(formatAnswer(FIELDS[2], 6)).toBe('6')
    expect(formatAnswer(FIELDS[1], undefined)).toBe('–')
  })
})
