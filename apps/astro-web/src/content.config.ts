import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

function removeDupsAndLowerCase(array: string[]) {
	return [...new Set(array.map((str) => str.toLowerCase()))];
}

const titleSchema = z.string().max(60);
const descriptionSchema = z.string().max(160);

const baseSchema = z.object({
	title: titleSchema,
	description: descriptionSchema,
});

const documentSchema = baseSchema.extend({
	category: z.string().optional(),
	publishedAt: z
		.string()
		.or(z.date())
		.transform((val) => new Date(val)),
	updatedAt: z
		.string()
		.or(z.date())
		.optional()
		.transform((str) => (str ? new Date(str) : undefined)),
});

const legal = defineCollection({
	loader: glob({
		base: "./src/content/legal",
		pattern: "**/*.{md,mdx}",
	}),
	schema: () =>
		documentSchema.extend({
			group: z.string(),
		}),
});

const posts = defineCollection({
	loader: glob({
		base: "./src/content/marketing/posts",
		pattern: "**/*.{md,mdx}",
	}),
	schema: ({ image }) =>
		documentSchema.extend({
			coverImage: z
				.object({
					alt: z.string(),
					src: image(),
				})
				.optional(),
			ogImage: z.string().optional(),
			tags: z.array(z.string()).default([]).transform(removeDupsAndLowerCase),
			draft: z.boolean().default(false),
			pinned: z.boolean().default(false),
			featured: z.boolean().default(false),
		}),
});

const tag = defineCollection({
	loader: glob({ base: "./src/content/tag", pattern: "**/*.{md,mdx}" }),
	schema: z.object({
		title: titleSchema.optional(),
		description: descriptionSchema.optional(),
	}),
});

export const collections = { legal, posts, tag };
