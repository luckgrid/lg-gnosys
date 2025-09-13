import type { Env as BaseEnv } from "@configs/env";

export type Env = BaseEnv & Record<string, unknown>;

export type Entity = {
  name: string;
  email?: string;
  phone?: string;
  url?: string | URL;
};
