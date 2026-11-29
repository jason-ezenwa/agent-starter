import { PROFILE_FIELDS } from '@agent-app/contracts';
import type { ProfileDocument } from '../../profile/profile.schema';
import { filesIn } from '../../profile/profile.utils';

// The second system message: rebuilt every turn, so a profile edit applies on
// the next turn. Each answer goes under its question; a file by its name.
export function profileSystemMessage(profile: ProfileDocument): string {
  const fileNames = filesIn(profile.answers).map(
    ([key, file]) => [key, file.originalName] as const,
  );

  const shown = { ...profile.answers, ...Object.fromEntries(fileNames) };

  const answers = Object.fromEntries(
    PROFILE_FIELDS.filter((field) => field.key in shown).map((field) => [
      field.label,
      shown[field.key],
    ]),
  );

  return `<profile>\n${JSON.stringify(answers)}\n</profile>`;
}
