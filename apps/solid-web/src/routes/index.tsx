import Counter from "~/components/counter";

export default function Home() {
	return (
		<main class="flex-box layout-container py-layout-2 text-center">
			<header class="flex-box gap-display-2 py-layout-2">
				<h1 class="uppercase">Solid Home Page</h1>
				<p>With a scoped Counter Component using a Solid UI button</p>
			</header>
			<section class="flex-box gap-display-2 py-layout-2">
				<Counter />
				<p>
					Visit{" "}
					<a href="https://start.solidjs.com" rel="noopener" target="_blank">
						start.solidjs.com
					</a>{" "}
					to learn how to build SolidStart apps.
				</p>
			</section>
		</main>
	);
}
