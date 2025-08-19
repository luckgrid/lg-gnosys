import type { LinkProps } from "@ui/solid/link";
import { Link as SolidLink } from "@ui/solid/link";
import { cn } from "@utils/ui";

export function Link(props: LinkProps) {
	return <SolidLink {...props} class={cn("underline", props.class)} />;
}
