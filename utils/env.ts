/**
 * Typed access to environment values loaded from .env (see .env.example).
 * Values are read when accessed, so tests that don't need a test user
 * won't fail just because those variables are missing.
 */
function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Copy .env.example to .env and fill it in.`);
  }
  return value;
}

export const env = {
  get baseURL(): string {
    return process.env.BASE_URL ?? 'https://playwright.dev';
  },
  get testUserEmail(): string {
    return required('TEST_USER_EMAIL');
  },
  get testUserPassword(): string {
    return required('TEST_USER_PASSWORD');
  },
};
