import { PROFILE_FIELDS } from '@agent-app/contracts';
import type { ProfileDocument } from '../../profile/profile.schema';

// The second system message: rebuilt every turn, so a profile edit applies on
// the next turn. Each answer goes under its question, as the user saw it.
export function profileSystemMessage(profile: ProfileDocument): string {
  const answers = Object.fromEntries(
    PROFILE_FIELDS.filter((field) => field.key in profile.answers).map(
      (field) => [field.label, profile.answers[field.key]],
    ),
  );

  return `<profile>\n${JSON.stringify(answers)}\n</profile>`;
}
