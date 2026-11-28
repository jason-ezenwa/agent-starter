import type { StoredFile } from '../storage/storage.types';

// A file question's answer once committed: where the file lives, and what it was.
export type StoredProfileAnswerValue = string | number | string[] | StoredFile;

export type StoredProfileAnswers = Record<string, StoredProfileAnswerValue>;
