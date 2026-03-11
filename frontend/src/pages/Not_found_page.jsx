import { useEffect } from "react";

function Not_found_page() {
	useEffect(() => {
		document.body.style.background = "#eff6ff";
	}, []);

	return (
		<div className="flex flex-col items-center justify-center h-svh">
			<p className="text-5xl text-blue-600">
				404 <span className="text-xl">not found...</span>
			</p>
		</div>
	);
}

export default Not_found_page;
