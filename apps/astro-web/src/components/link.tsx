import type { LinkProps } from "@ui/solid/link";
import { cn } from "@utils/ui";
import { splitProps } from "solid-js";

export function TextLink(props: LinkProps) {
	const [local, others] = splitProps(props, ["children", "class", "href"]);

	return (
		<a
			class={cn("hover:text-accent", local.class)}
			href={local.href}
			{...others}
		>
			{local.children}
		</a>
	);
}
