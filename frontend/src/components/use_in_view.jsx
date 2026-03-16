import { useState, useCallback, useRef } from "react";

function use_in_view() {
	const observer_ref = useRef(null);
	const [in_view, set_in_view] = useState(false);

	const ref = useCallback((node) => {
		if (!node) {
			observer_ref.current.disconnect();
			return;
		}

		observer_ref.current = new IntersectionObserver(([entry]) => {
			set_in_view(entry.isIntersecting);
		});

		observer_ref.current.observe(node);
	}, []);

	return { ref, in_view };
}

export default use_in_view;
