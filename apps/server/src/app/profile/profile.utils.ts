import type { ProfileResponse } from '@agent-app/contracts';
import type { ProfileDocument } from './profile.schema';

export function toProfileResponse(profile: ProfileDocument): ProfileResponse {
  return {
    id: profile._id.toHexString(),
    answers: profile.answers,
    createdAt: profile.createdAt.toISOString(),
  };
}
