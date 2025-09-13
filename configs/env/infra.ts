import { z } from "zod";

// Infrastructure environment variables - includes variables that're predefined and/or required by your infrastructure.

export type InfraEnv = z.infer<typeof infraEnvSchema>;

export const infraEnvSchema = z.object({
  // Builds
  ANALYZE: z.string().optional(),
  // Coolify
  COOLIFY_FQDN: z.string().optional(),
  COOLIFY_URL: z.string().optional(),
  COOLIFY_BRANCH: z.string().optional(),
  COOLIFY_RESOURCE_UUID: z.string().optional(),
  COOLIFY_CONTAINER_NAME: z.string().optional(),
  SOURCE_COMMIT: z.string().optional(),
  PORT: z.coerce.number(),
  HOST: z.string().optional(),
  // Node
  NODE_ENV: z.enum(["development", "production", "test"]).optional(),
  // NOTE: Uncomment these to disable tracking from external libraries (i.e. Vercel)
  // Turbo Telemetry - https://turborepo.com/docs/telemetry
  // TURBO_TELEMETRY_DEBUG: z.coerce.number().default(1),
  // TURBO_TELEMETRY_DISABLED: z.coerce.number().default(1),
  // Console Do Not Track (DNT) - https://consoledonottrack.com/
  // DO_NOT_TRACK: z.coerce.number().default(1),
});

export const infraEnvRuntime = {
  // Builds
  ANALYZE: process.env.ANALYZE,
  // Coolify
  COOLIFY_FQDN: process.env.COOLIFY_FQDN,
  COOLIFY_URL: process.env.COOLIFY_URL,
  COOLIFY_BRANCH: process.env.COOLIFY_BRANCH,
  COOLIFY_RESOURCE_UUID: process.env.COOLIFY_RESOURCE_UUID,
  COOLIFY_CONTAINER_NAME: process.env.COOLIFY_CONTAINER_NAME,
  SOURCE_COMMIT: process.env.SOURCE_COMMIT,
  PORT: process.env.PORT,
  HOST: process.env.HOST,
  // Node
  NODE_ENV: process.env.NODE_ENV,
  // TURBO_TELEMETRY_DEBUG: process.env.TURBO_TELEMETRY_DEBUG,
  // TURBO_TELEMETRY_DISABLED: process.env.TURBO_TELEMETRY_DISABLED,
  // DO_NOT_TRACK: process.env.DO_NOT_TRACK,
};

export const infraEnv = infraEnvSchema.parse(process.env);
