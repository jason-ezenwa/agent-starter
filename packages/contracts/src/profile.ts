import { z } from "zod";

export type ProfileFieldOption = { value: string; label: string };

type BaseField = {
  key: string;
  label: string;
  // Shown under the label.
  hint?: string;
  required: boolean;
};

// One question on the onboarding form. The form, the server's validation and
// the agent's context are all built from this list.
export type ProfileFieldDefinition =
  | (BaseField & { kind: "text"; maxLength: number; placeholder?: string })
  | (BaseField & { kind: "textarea"; maxLength: number; placeholder?: string })
  | (BaseField & { kind: "number"; min: number; max: number })
  | (BaseField & { kind: "select"; options: readonly ProfileFieldOption[] })
  | (BaseField & {
      kind: "multi-select";
      options: readonly ProfileFieldOption[];
      maxItems: number;
    });

export type ProfileFieldKind = ProfileFieldDefinition["kind"];

// Placeholder questions: replace them with the ones your agent needs.
export const PROFILE_FIELDS = [
  {
    key: "role",
    kind: "text",
    label: "What do you do?",
    placeholder: "Product designer",
    required: true,
    maxLength: 80,
  },
  {
    key: "experience-level",
    kind: "select",
    label: "How experienced are you?",
    required: true,
    options: [
      { value: "starting-out", label: "Starting out" },
      { value: "experienced", label: "Experienced" },
      { value: "expert", label: "Expert" },
    ],
  },
  {
    key: "goals",
    kind: "textarea",
    label: "What do you want help with?",
    hint: "The agent reads this before every reply.",
    required: false,
    maxLength: 1000,
  },
] as const satisfies readonly ProfileFieldDefinition[];

export type ProfileAnswerValue = string | number | string[];

export type ProfileAnswers = Record<string, ProfileAnswerValue>;

function valueSchema(field: ProfileFieldDefinition): z.ZodType {
  switch (field.kind) {
    case "text":
    case "textarea":
      return z.string().trim().min(1).max(field.maxLength);
    case "number":
      return z.number().int().min(field.min).max(field.max);
    case "select":
      return z.enum(field.options.map((option) => option.value));
    case "multi-select":
      return z
        .array(z.enum(field.options.map((option) => option.value)))
        .min(1)
        .max(field.maxItems)
        .refine((values) => new Set(values).size === values.length);
  }
}

// The answers a list of fields accepts: every required field, nothing else.
export function profileAnswersSchemaFor(
  fields: readonly ProfileFieldDefinition[],
) {
  return z.strictObject(
    Object.fromEntries(
      fields.map((field) => [
        field.key,
        field.required ? valueSchema(field) : valueSchema(field).optional(),
      ]),
    ),
  );
}

export const profileAnswersSchema = profileAnswersSchemaFor(PROFILE_FIELDS);

export type CreateProfileRequest = { answers: ProfileAnswers };

export type ProfileResponse = {
  id: string;
  answers: ProfileAnswers;
  createdAt: string;
};
