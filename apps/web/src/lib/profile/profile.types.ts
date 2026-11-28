// The form's own values: text, a list for a multi-select or a chosen file, until it is parsed.
export type ProfileFormValue = string | string[] | File | null

export type ProfileFormValues = Record<string, ProfileFormValue>

// Each field's error, by key.
export type ProfileFormErrors = Record<string, string>
