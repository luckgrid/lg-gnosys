import { baseUrl } from "../env.config";

export const appConfig = {
	author: "",
	title: "Astro Web",
	description: "An opinionated starter theme for Astro",
	url: baseUrl,
	date: {
		locale: "en-US",
		options: {
			day: "numeric",
			month: "short",
			year: "numeric",
		},
	},
	lang: "en-US",
	ogLocale: "en_US",
};

export const appNavigation: { path: string; title: string }[] = [
	{
		path: "/",
		title: "Home",
	},
	{
		path: "/about/",
		title: "About",
	},
	{
		path: "/blog/",
		title: "Blog",
	},
];
