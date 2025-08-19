// @refresh reload
import { mount, StartClient } from "@solidjs/start/client";

// biome-ignore lint/style/noNonNullAssertion: fix this issue or configure biome to ignore this (if it's a solid pattern)
mount(() => <StartClient />, document.getElementById("app")!);
