import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const ENV_FILE = resolve(__dirname, '../../.env');

// Local runs read the root .env. In CI there is no file: values come from the job environment.
// Variables already set in the environment win over .env (Node's loadEnvFile does not override them).
if (existsSync(ENV_FILE)) {
  process.loadEnvFile(ENV_FILE);
}

// Fail fast at startup with a clear message instead of a confusing timeout later.
function required(name: string): string {
  const value = process.env[name];
  if (value === undefined || value.trim() === '') {
    throw new Error(
      `Missing required environment variable "${name}". Copy .env.example to .env and fill it in.`,
    );
  }
  return value;
}

/**
 * Validated test configuration. Import this instead of reading `process.env` directly.
 *
 * @example
 * import { env } from '../src/core/env';
 * await page.goto(env.baseUrl);
 */
export const env = {
  baseUrl: required('BASE_URL'),
  adminUser: required('ADMIN_USER'),
  adminPassword: required('ADMIN_PASSWORD'),
} as const;
