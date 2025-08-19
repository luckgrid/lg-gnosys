import { envSchema } from "@configs/env";
import { getBaseUrl } from "@utils/app";
import { envField } from "astro/config";

// TODO:
// - Move config patterns into @configs/astro and import directly into astro.config.mjs
// - Map more env variables to schema using reusable astro utils or configs

const env = envSchema.parse(process.env);

export const baseUrl = getBaseUrl(env);

export const schema = {
	PORT: envField.number({
		context: "server",
		access: "public",
		default: 3000,
	}),
};
