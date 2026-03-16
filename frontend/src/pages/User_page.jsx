import { useState, useEffect } from "react";

import get_all_nations from "../api/gets/get_all_nations.js";
import load_data from "../misc/load_data.js";
import { use_user_page_context } from "../contexts/User_page_context.jsx";
import Nav from "../components/user/Nav.jsx";
import Map_view from "../components/user/Map_view.jsx";
import List_view from "../components/user/List_view.jsx";
import use_in_view from "../components/use_in_view.jsx";

function User_page() {
	const [nations, set_nations] = useState([]);
	const [hidden_nav, set_hidden_nav] = useState(false);
	const { view } = use_user_page_context();
	const { in_view, ref } = use_in_view();

	useEffect(() => {
		load_data({ getter: get_all_nations, setter: set_nations });
	}, []);

	return (
		<div className="h-full w-full">
			<Nav in_view={in_view} hidden={hidden_nav} />
			{view === "list" ? (
				<List_view nations={nations} observer_ref={ref} />
			) : (
				<Map_view nations={nations} set_hidden_nav={set_hidden_nav} />
			)}
		</div>
	);
}

export default User_page;
