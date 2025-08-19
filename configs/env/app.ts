import { z } from 'zod';

// App environment variables configured for each app and used alongside various packages and services.

export type AppEnv = z.infer<typeof appEnvSchema>;

export const appEnvSchema = z.object({
  // App Metadata
  APP_NAME: z.string().optional().default('LG Gnosys App'),
  APP_SHORTNAME: z.string().optional().default('Gnosys App'),
  APP_TITLE: z
    .string()
    .optional()
    .default(
      'A fully accessible, responsive, scalable, framework agnostic web app'
    ),
  APP_SUBTITLE: z
    .string()
    .optional()
    .default(
      'LG Gnosys lets you build a feature rich, web and native platform, and own all your products and services in one place.'
    ),
  APP_DESCRIPTION: z
    .string()
    .optional()
    .default(
      'This app was developed with LG Gnosys, a powerful web and native app production platform for handling all [product, business, client] needs. Launch your ideas without worry using LG Gnosys as your fully [scalable, accesible, responsive], framework agnostic, digital product development platform.'
    ),
  APP_LOCALE: z.string().optional().default('en-US'),
  // App Assets
  APP_LOGO: z.string().optional().default('/assets/logos/logo.svg'),
  APP_IMAGE: z.string().optional().default('/assets/images/banner.svg'),
  APP_APPLE_ICON: z
    .string()
    .optional()
    .default('/assets/icons/apple-touch-icon.png'),
  APP_APPLE_ICON_SIZES: z.string().optional(),
  APP_FAVICON: z.string().optional().default('/assets/icons/favicon.svg'),
  APP_FAVICON_SIZES: z.string().optional(),
  APP_MANIFEST_ICON: z
    .string()
    .optional()
    .default('/assets/icons/app-manifest.png'),
  APP_MANIFEST_ICON_SIZES: z.string().optional().default('192x192,512x512'),
  // App Colors
  APP_COLOR_BACKGROUND: z.string().optional().default('#ffffff'),
  APP_COLOR_THEME: z.string().optional().default('#ffffff'),
  // App Viewport Colors
  APP_COLOR_DARK: z.string().optional().default('#000000'),
  APP_COLOR_LIGHT: z.string().optional().default('#ffffff'),
  APP_COLOR_SCHEME: z.string().optional().default('dark light'),
  // App Author - In case of multiple authors, modify authors property inside app config (or metadata) file
  APP_AUTHOR_NAME: z.string().optional().default('Luckgrid Inc'),
  APP_AUTHOR_EMAIL: z.string().optional(),
  APP_AUTHOR_ICON: z.string().optional().default('/assets/icons/author.svg'),
  APP_AUTHOR_HOSTNAME: z.string().optional().default('www'),
  APP_AUTHOR_DOMAIN: z.string().optional().default('luckgrid.net'),
  // App Organization
  APP_ORG_NAME: z.string().optional(),
  APP_ORG_EMAIL: z.string().optional(),
  APP_ORG_PHONE: z.string().optional(),
  APP_ORG_ICON: z.string().optional(),
  APP_ORG_HOSTNAME: z.string().optional().default('www'),
  APP_ORG_DOMAIN: z.string().optional(),
  // App Options
  APP_MODE: z.enum(['countdown', 'maintenance']).optional(),
  APP_STATUS: z
    .enum(['archive', 'dev', 'live', 'preview'])
    .optional()
    .default('dev'),
  // App DNS
  APP_URL: z.string().optional(),
  APP_HOSTNAME: z.string().optional(),
  APP_DOMAIN: z.string().optional().default('luckgrid.app'),
  APP_PRODUCTION_HOSTNAME: z.string().optional().default('www'),
  APP_PRODUCTION_DOMAIN: z.string().optional(),
});

export const appEnvRuntime = {
  // App Metadata
  APP_NAME: process.env.APP_NAME,
  APP_SHORTNAME: process.env.APP_SHORTNAME,
  APP_TITLE: process.env.APP_TITLE,
  APP_SUBTITLE: process.env.APP_SUBTITLE,
  APP_DESCRIPTION: process.env.APP_DESCRIPTION,
  APP_LOCALE: process.env.APP_LOCALE,
  // App Assets
  APP_LOGO: process.env.APP_LOGO,
  APP_IMAGE: process.env.APP_IMAGE,
  // App Apple Icons
  APP_APPLE_ICON: process.env.APP_APPLE_ICON,
  APP_APPLE_ICON_SIZES: process.env.APP_APPLE_ICON_SIZES,
  // App Favicons
  APP_FAVICON: process.env.APP_FAVICON,
  APP_FAVICON_SIZES: process.env.APP_FAVICON_SIZES,
  // App Manifest Icons
  APP_MANIFEST_ICON: process.env.APP_MANIFEST_ICON,
  APP_MANIFEST_ICON_SIZES: process.env.APP_MANIFEST_ICON_SIZES,
  // App Colors
  APP_COLOR_BACKGROUND: process.env.APP_COLOR_BACKGROUND,
  APP_COLOR_THEME: process.env.APP_COLOR_THEME,
  // App Viewport Colors
  APP_COLOR_DARK: process.env.APP_COLOR_DARK,
  APP_COLOR_LIGHT: process.env.APP_COLOR_LIGHT,
  APP_COLOR_SCHEME: process.env.APP_COLOR_SCHEME,
  // App Author
  APP_AUTHOR_NAME: process.env.APP_AUTHOR_NAME,
  APP_AUTHOR_EMAIL: process.env.APP_AUTHOR_EMAIL,
  APP_AUTHOR_ICON: process.env.APP_AUTHOR_ICON,
  APP_AUTHOR_HOSTNAME: process.env.APP_AUTHOR_HOSTNAME,
  APP_AUTHOR_DOMAIN: process.env.APP_AUTHOR_DOMAIN,
  // App Organization
  APP_ORG_NAME: process.env.APP_ORG_NAME,
  APP_ORG_EMAIL: process.env.APP_ORG_EMAIL,
  APP_ORG_PHONE: process.env.APP_ORG_PHONE,
  APP_ORG_ICON: process.env.APP_ORG_ICON,
  APP_ORG_HOSTNAME: process.env.APP_ORG_HOSTNAME,
  APP_ORG_DOMAIN: process.env.APP_ORG_DOMAIN,
  // App Options
  APP_MODE: process.env.APP_MODE,
  APP_STATUS: process.env.APP_STATUS,
  // App DNS
  APP_URL: process.env.APP_URL,
  APP_HOSTNAME: process.env.APP_HOSTNAME,
  APP_DOMAIN: process.env.APP_DOMAIN,
  APP_PRODUCTION_HOSTNAME: process.env.APP_PRODUCTION_HOSTNAME,
  APP_PRODUCTION_DOMAIN: process.env.APP_PRODUCTION_DOMAIN,
};

export const appEnv = appEnvSchema.parse(process.env);
