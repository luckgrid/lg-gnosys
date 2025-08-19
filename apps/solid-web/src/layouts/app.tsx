import type { SeoProps } from "@ui/solid/seo";
import { Seo } from "@ui/solid/seo";
import type { ParentProps } from "solid-js";
import { Suspense, splitProps } from "solid-js";
import type { AppFooterProps, AppHeaderProps } from "~/components/layout/app";
import { AppFooter, AppHeader } from "~/components/layout/app";

// TODO:
// - setup app config with nav items and other metadata∂

export type AppLayoutProps = ParentProps<{
	seo?: SeoProps;
	header?: AppHeaderProps;
	footer?: AppFooterProps;
}>;

export default function AppLayout(props: AppLayoutProps) {
	const [local, others] = splitProps(props, [
		"children",
		"seo",
		"header",
		"footer",
	]);

	return (
		<Seo {...local.seo} {...others}>
			<Suspense>
				<AppHeader {...local.header} />
				{local.children}
				<AppFooter {...local.footer} />
			</Suspense>
		</Seo>
	);
}
