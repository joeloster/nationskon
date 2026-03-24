import { useState, useEffect } from "react";

import get_nation from "../api/gets/get_nation.js";
import load_data from "../misc/load_data.js";
import Loader from "../components/Loader.jsx";
import Events from "../components/admin/Events.jsx";
import Active_event_control_panel from "../components/admin/Active_event_control_panel.jsx";

function Admin_page() {
	const [nation, set_nation] = useState({});
	const [is_loading, set_is_loading] = useState(true);

	useEffect(() => {
		document.body.style.background = "#ffffff";
	}, []);
	useEffect(() => {
		load_data({ getter: get_nation, setter: set_nation, loader: set_is_loading });
	}, []);

	if (is_loading)
		return (
			<div className="flex h-full justify-center items-center">
				<Loader color="#2563eb" size={40} />
			</div>
		);

	return (
		<div className="p-2 md:p-4 flex flex-col gap-2 h-full w-full bg-white">
			{nation.name ? (
				<div className="flex items-center gap-6 px-1.25">
					<img src={`/nationer/${nation.logo_url}`} alt="" style={{ width: 55, height: 55 }} />
					<p className="text-2xl">{nation.name}</p>
				</div>
			) : (
				<Loader color="#2563eb" size={20} />
			)}

			<div className="grid md:grid-cols-2 gap-4 w-full items-start">
				<div className="flex justify-center p-2 bg-blue-50 rounded-lg min-h-[calc(50dvh-5.5rem)] md:min-h-[calc(100dvh-11rem)]">
					<Active_event_control_panel nation={nation} />
				</div>
				<div className="flex justify-center p-2 bg-blue-50 rounded-lg min-h-[calc(50dvh-5.5rem)] md:min-h-[calc(100dvh-11rem)]">
					<Events nation={nation} />
				</div>
			</div>
		</div>
	);
}

export default Admin_page;
