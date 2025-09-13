import { getBaseUrl } from "@utils/app";
import type { Env } from "@utils/app/types";

// Base app config type
export type AppConfig = {
  url: string | URL;
  name: string;
  title: string;
  shortname?: string;
  subtitle?: string;
  description?: string;
  locale?: string;
};

// Get base app config from env
export function getAppConfig(env: Env): AppConfig {
  return {
    url: new URL(getBaseUrl(env)),
    name: env.APP_NAME,
    shortname: env.APP_SHORTNAME,
    subtitle: env.APP_SUBTITLE,
    title: env.APP_TITLE,
    description: env.APP_DESCRIPTION,
    locale: env.APP_LOCALE,
  };
}
