import type { Env } from '@utils/app/types';

/**
 * Get base URL from env with fallback to localhost if no domains are set
 *
 * @param env - Environment configuration
 * @returns Base URL
 *
 * @example
 * ```tsx
 * getBaseUrl({ NODE_ENV: "production", APP_PRODUCTION_DOMAIN: "example.com" });
 * // Returns: "https://example.com"
 * ```
 */
export function getBaseUrl(env: Partial<Env>): string {
  if (env.NODE_ENV === 'production' && env.APP_PRODUCTION_DOMAIN) {
    return env.APP_PRODUCTION_HOSTNAME
      ? `https://${env.APP_PRODUCTION_HOSTNAME}.${env.APP_PRODUCTION_DOMAIN}`
      : `https://${env.APP_PRODUCTION_DOMAIN}`;
  }

  if (env.APP_DOMAIN) {
    return env.APP_HOSTNAME
      ? `https://${env.APP_HOSTNAME}.${env.APP_DOMAIN}`
      : `https://${env.APP_DOMAIN}`;
  }

  if (env.APP_URL) {
    return env.APP_URL;
  }

  return `http://localhost:${env.PORT}`;
}

/**
 * Get email from domain and handle
 *
 * @param domain - Domain name
 * @param handle - Handle name
 * @returns Email address
 *
 * @example
 * ```tsx
 * getEmail("example.com", "contact");
 * // Returns: "contact@example.com"
 * ```
 */
export function getEmail(domain?: string, handle?: string): string {
  return domain ? `${handle ?? 'contact'}@${domain}` : '';
}
