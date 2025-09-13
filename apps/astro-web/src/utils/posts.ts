import type { CollectionEntry } from "astro:content";
import { getCollection } from "astro:content";

/**
 * getAllPosts - filter out draft posts based on the environment
 *
 * @returns all posts that are not draft
 */
export async function getAllPosts(): Promise<CollectionEntry<"posts">[]> {
	return await getCollection("posts", ({ data }: CollectionEntry<"posts">) => {
		return import.meta.env.PROD ? !data.draft : true;
	});
}

/**
 * groupPostsByYear - groups posts by year (based on option siteConfig.sortPostsByUpdatedDate), using the year as the key
 *
 * Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 *
 * @param posts - the posts to group
 * @returns the posts grouped by year
 */
export function groupPostsByYear(posts: CollectionEntry<"posts">[]) {
	return posts.reduce<Record<string, CollectionEntry<"posts">[]>>(
		(acc, post) => {
			const year = post.data.publishedAt.getFullYear();
			if (!acc[year]) {
				acc[year] = [];
			}

			acc[year]?.push(post);

			return acc;
		},
		{},
	);
}
