export const PROFILE_FORM_ERRORS = {
  required: 'Answer this question',
  choose: 'Choose an option',
  chooseSome: 'Choose at least one',
  tooMany: (max: number) => `Choose up to ${max}`,
  tooLong: (max: number) => `Use ${max} characters or fewer`,
  range: (min: number, max: number) => `Use a whole number from ${min} to ${max}`,
} as const

export const WHOLE_NUMBER = /^-?\d+$/

export const HTTP_CONFLICT = 409
