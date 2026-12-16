import { config } from 'dotenv';
import { isDeployedEnv } from './app-env';
import { DEV_WEB_ORIGIN } from './trusted-origins.constants';

config();

const devOrigins = isDeployedEnv() ? [] : [DEV_WEB_ORIGIN];

export const TRUSTED_ORIGINS = [...devOrigins, process.env.FRONTEND_URL].filter(
  (origin): origin is string => Boolean(origin),
);
