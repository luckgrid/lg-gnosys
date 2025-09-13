import type { CollectionEntry } from "astro:content";
import { getCollection } from "astro:content";

/**
 * getAllTags - returns all tags created from posts (inc duplicate tags)
 *
 * Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 *
 * @param posts - the posts to get the tags from
 * @returns the tags
 */
export function getAllTags(posts: CollectionEntry<"posts">[]) {
	return posts.flatMap((post) => [...post.data.tags]);
}

/**
 * getUniqueTags - returns all unique tags created from posts
 *
 * Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 *
 * @param posts - the posts to get the tags from
 * @returns the unique tags
 */
export function getUniqueTags(posts: CollectionEntry<"posts">[]) {
	return [...new Set(getAllTags(posts))];
}

/**
 * getUniqueTagsWithCount - returns a count of each unique tag - [[tagName, count], ...]
 *
 * Note: This function doesn't filter draft posts, pass it the result of getAllPosts above to do so.
 *
 * @param posts - the posts to get the tags from
 * @returns the unique tags with count
 */
export function getUniqueTagsWithCount(
	posts: CollectionEntry<"posts">[],
): [string, number][] {
	return [
		...getAllTags(posts).reduce(
			(acc, t) => acc.set(t, (acc.get(t) ?? 0) + 1),
			new Map<string, number>(),
		),
	].sort((a, b) => b[1] - a[1]);
}

/**
 * getTagMeta - Get tag metadata by tag name
 *
 * @param tag - the tag name
 * @returns the tag metadata
 */
export async function getTagMeta(
	tag: string,
): Promise<CollectionEntry<"tag"> | undefined> {
	const tagEntries = await getCollection(
		"tag",
		(entry: CollectionEntry<"tag">) => {
			return entry.id === tag;
		},
	);

	return tagEntries[0];
}
