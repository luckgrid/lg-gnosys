import type { FooterProps, HeaderProps } from "@ui/solid/layout";
import { Footer, Header } from "@ui/solid/layout";
import { NavLink, TextLink } from "@ui/solid/link";
import { cn } from "@utils/ui";
import { splitProps } from "solid-js";

// TODO:
// - setup app config from env to use inside src (or use env or other metadata from astro.config)
// - decide if header and footer should update based on route changes or using props passed through page into layout components

type AppHeaderProps = HeaderProps;

function AppHeader(props: AppHeaderProps) {
	const [local, others] = splitProps(props, ["class"]);

	return (
		<Header
			data-slot="app-header"
			class={cn(
				"layout-container gap-display-2 py-display-4 items-center justify-between",
				local.class,
			)}
			{...others}
		>
			<NavLink data-slot="header-brand" href="/" class="text-lead">
				Solid Web
			</NavLink>
			<nav data-slot="header-nav" class="flex-bar gap-nav-4">
				<NavLink href="/about" class="hover:underline">
					About
				</NavLink>
			</nav>
		</Header>
	);
}

type AppFooterProps = FooterProps;

function AppFooter(props: AppFooterProps) {
	const [local, others] = splitProps(props, ["class"]);

	return (
		<Footer
			data-slot="app-footer"
			class={cn(
				"layout-container gap-display-2 py-display-4 items-center justify-between",
				local.class,
			)}
			{...others}
		>
			<p data-slot="footer-copyright" class="text-caption">
				<small class="text-[75%]">&copy;</small> {new Date().getFullYear()},{" "}
				<TextLink
					href="https://www.luckgrid.net"
					target="_blank"
					rel="noopener noreferrer"
				>
					Luckgrid Inc
				</TextLink>
				. Open sourced under the{" "}
				<TextLink
					href="https://opensource.org/license/mit"
					target="_blank"
					rel="noopener noreferrer"
				>
					MIT License
				</TextLink>
				.
			</p>
		</Footer>
	);
}

export { AppHeader, AppFooter };
export type { AppHeaderProps, AppFooterProps };
