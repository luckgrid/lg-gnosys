import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";

import AppLayout from "~/layouts/app";
import "~/styles/app.css";

export default function App() {
	return (
		<Router
			root={(props) => (
				<AppLayout
					seo={{
						title: "Solid Start Web App",
						description: "A web app built with Solid Start Framework",
					}}
					{...props}
				/>
			)}
		>
			<FileRoutes />
		</Router>
	);
}
