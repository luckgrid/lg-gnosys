import { getEmail } from "@utils/app";
import type { Entity, Env } from "@utils/app/types";

export type Org = Entity;

// Get app organization email from env
export function getOrgEmail(env: Env): string {
  if (env.APP_ORG_EMAIL) {
    return env.APP_ORG_EMAIL;
  }

  if (env.APP_ORG_DOMAIN) {
    return getEmail(env.APP_ORG_DOMAIN);
  }

  return getEmail(env.APP_PRODUCTION_DOMAIN);
}

// Get app organization URL from env
export function getOrgUrl(env: Env): string {
  if (env.APP_ORG_DOMAIN) {
    return env.APP_ORG_HOSTNAME
      ? `https://${env.APP_ORG_HOSTNAME}.${env.APP_ORG_DOMAIN}`
      : `https://${env.APP_ORG_DOMAIN}`;
  }

  if (env.APP_PRODUCTION_DOMAIN) {
    return env.APP_PRODUCTION_HOSTNAME
      ? `https://${env.APP_PRODUCTION_HOSTNAME}.${env.APP_PRODUCTION_DOMAIN}`
      : `https://${env.APP_PRODUCTION_DOMAIN}`;
  }

  return "";
}

// Get app organization from env
export function getOrg(env: Env): Org {
  return {
    name: (env.APP_ORG_NAME ||
      env.APP_SHORTNAME ||
      env.APP_NAME ||
      "") as string,
    email: getOrgEmail(env),
    phone: env.APP_ORG_PHONE,
    url: getOrgUrl(env),
  };
}
