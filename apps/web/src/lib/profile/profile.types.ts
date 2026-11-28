// The form's own values: every answer is text, or a list for a multi-select, until it is parsed.
export type ProfileFormValues = Record<string, string | string[]>

// Each field's error, by key.
export type ProfileFormErrors = Record<string, string>
