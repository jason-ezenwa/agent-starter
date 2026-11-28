import {
  isFileField,
  PROFILE_FIELDS,
  type ProfileAnswerInputs,
  type ProfileAnswers,
  type ProfileResponse,
  type UploadedFileRef,
} from '@agent-app/contracts';
import type { StoredFile } from '../storage/storage.types';
import type { ProfileDocument } from './profile.schema';
import type {
  StoredProfileAnswers,
  StoredProfileAnswerValue,
} from './profile.types';

export const PROFILE_FILE_FIELDS = PROFILE_FIELDS.filter(isFileField);

// Only a file question's answer is an object.
function isObject<T>(
  value: T,
): value is Exclude<T, string | number | string[]> {
  return typeof value === 'object' && !Array.isArray(value);
}

// The committed files a profile holds, by question key.
export function filesIn(answers: StoredProfileAnswers): [string, StoredFile][] {
  return PROFILE_FILE_FIELDS.flatMap((field) => {
    const file = answers[field.key];
    return isObject(file) ? [[field.key, file]] : [];
  });
}

// The uploads a validated set of answers names, by question key.
export function uploadsIn(
  answers: ProfileAnswerInputs,
): [string, UploadedFileRef][] {
  return PROFILE_FILE_FIELDS.flatMap((field) => {
    const upload = answers[field.key];
    return isObject(upload) ? [[field.key, upload]] : [];
  });
}

// The answers to save: each upload swapped for its committed file.
export function withCommittedFiles(
  answers: ProfileAnswerInputs,
  files: [string, StoredFile][],
): StoredProfileAnswers {
  const committed = new Map(files);

  return Object.fromEntries(
    Object.entries(answers).flatMap(
      ([key, value]): [string, StoredProfileAnswerValue][] => {
        if (!isObject(value)) return [[key, value]];
        const file = committed.get(key);
        return file ? [[key, file]] : [];
      },
    ),
  );
}

// File answers without their storage paths, which stay on the server.
export function toPublicAnswers(answers: StoredProfileAnswers): ProfileAnswers {
  const files = filesIn(answers).map(
    ([key, { originalName, mimeType, size }]) => [
      key,
      { originalName, mimeType, size },
    ],
  );

  return { ...answers, ...Object.fromEntries(files) };
}

export function toProfileResponse(profile: ProfileDocument): ProfileResponse {
  return {
    id: profile._id.toHexString(),
    answers: toPublicAnswers(profile.answers),
    createdAt: profile.createdAt.toISOString(),
  };
}
