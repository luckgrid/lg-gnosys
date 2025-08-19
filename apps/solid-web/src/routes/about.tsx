import { Title } from "@solidjs/meta";

// TODO:
// - Update SEO component to return different meta types without a provider

export default function About() {
	return (
		<>
			<Title>About Solid Web</Title>
			<main class="flex-box layout-container py-layout-2 text-center">
				<header class="flex-box gap-display-2 py-layout-2">
					<h1 class="uppercase">About Page</h1>
				</header>
			</main>
		</>
	);
}
