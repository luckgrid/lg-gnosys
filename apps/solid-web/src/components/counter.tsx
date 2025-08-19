import { Button } from "@ui/solid/button";
import { cn } from "@utils/ui";
import type { JSX } from "solid-js";
import { createSignal } from "solid-js";

type CounterProps = JSX.IntrinsicElements["div"] & {
	class?: string;
};

export default function Counter(props: CounterProps) {
	const [count, setCount] = createSignal(0);

	return (
		<div class={cn("flex flex-col items-center gap-display-2", props.class)}>
			<span class="text-heading" data-slot="counter-count">
				{count()}
			</span>
			<Button
				class="button-neutral"
				data-slot="counter-button"
				onClick={() => setCount(count() + 1)}
				type="button"
			>
				Increase Count
			</Button>
		</div>
	);
}
