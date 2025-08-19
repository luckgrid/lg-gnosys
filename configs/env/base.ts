import { appEnvRuntime, appEnvSchema } from '@configs/env/app';
import { infraEnvRuntime, infraEnvSchema } from '@configs/env/infra';
import { z } from 'zod';

export type Env = z.infer<typeof envSchema>;

export const envSchema = z.object({
  ...appEnvSchema.shape,
  ...infraEnvSchema.shape,
});

export const envRuntime = {
  ...appEnvRuntime,
  ...infraEnvRuntime,
};

export const env = envSchema.parse(envRuntime);
