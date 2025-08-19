import { getEmail } from '@utils/app';
import type { Entity, Env } from '@utils/app/types';

export type Author = Omit<Entity, 'phone'>;

// Get app author email from env
export function getAuthorEmail(env: Env): string {
  if (env.APP_AUTHOR_EMAIL) {
    return env.APP_AUTHOR_EMAIL;
  }

  return getEmail(env.APP_AUTHOR_DOMAIN);
}

// Get app author URL from env
export function getAuthorUrl(env: Env): string {
  if (!env.APP_AUTHOR_DOMAIN) {
    return '';
  }

  return env.APP_AUTHOR_HOSTNAME
    ? `https://${env.APP_AUTHOR_HOSTNAME}.${env.APP_AUTHOR_DOMAIN}`
    : `https://${env.APP_AUTHOR_DOMAIN}`;
}

// Get app author from env
export function getAuthor(env: Env): Author {
  return {
    name: env.APP_AUTHOR_NAME,
    email: getAuthorEmail(env),
    url: getAuthorUrl(env),
  };
}
