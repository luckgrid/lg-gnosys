import type { CollectionEntry } from "astro:content";

// import { appConfig } from "~/app.config";

// TODO: move to app config
const dateConfig = {
	locale: "en-US",
	options: {
		day: "numeric",
		month: "short",
		year: "numeric",
	},
};

export function getFormattedDate(
	date: Date | undefined,
	options?: Intl.DateTimeFormatOptions,
): string {
	if (date === undefined) {
		return "Invalid Date";
	}

	return new Intl.DateTimeFormat(dateConfig.locale, {
		...(dateConfig.options as Intl.DateTimeFormatOptions),
		...options,
	}).format(date);
}

export function collectionDateSort(
	a: CollectionEntry<"legal" | "posts">,
	b: CollectionEntry<"legal" | "posts">,
) {
	return b.data.publishedAt.getTime() - a.data.publishedAt.getTime();
}
