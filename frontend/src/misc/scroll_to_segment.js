function scroll_to_segment(upper_bound_ref, lower_bound_ref) {
	const upper = upper_bound_ref.current;
	const lower = lower_bound_ref.current;
	const upper_point = upper.getBoundingClientRect().top + window.scrollY;
	const lower_point = lower.getBoundingClientRect().bottom + window.scrollY;
	const segmet_height = lower_point - upper_point;
	const viewport_height = window.innerHeight;

	const scroll_to =
		segmet_height >= viewport_height ? upper_point : upper_point - (viewport_height - segmet_height) / 2;

	window.scrollTo({ top: scroll_to, behavior: "smooth" });
}

export default scroll_to_segment;
