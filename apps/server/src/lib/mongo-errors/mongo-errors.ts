import { DUPLICATE_KEY_ERROR_CODE } from './mongo-errors.constants';
import type { CodedError } from './mongo-errors.types';

export function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    (error as CodedError).code === DUPLICATE_KEY_ERROR_CODE
  );
}
