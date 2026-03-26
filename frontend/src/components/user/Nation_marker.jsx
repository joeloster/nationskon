import { useState, useEffect } from "react";
import { Marker } from "react-leaflet";

import generate_logo from "../../misc/generate_logo.js";
import load_data from "../../misc/load_data.js";
import get_active_nation_type from "../../api/gets/get_active_nation_type.js";

function Nation_marker({ nation, onclick, unlock_map }) {
	const [nation_type, set_nation_type] = useState({});

	useEffect(() => {
		load_data({
			nation_id: nation.id,
			getter: get_active_nation_type,
			setter: set_nation_type,
		});
	}, [nation.id]);

	function generate_path(event_type) {
		switch (event_type) {
			case "club":
				return "/pins/club.png";
			case "pub":
				return "pins/pub.png";
			case "lunch":
				return "/pins/lunch.png";
			default:
				return "/pins/nation.png";
		}
	}
	const path = generate_path(nation_type.type);
	const icon = generate_logo(path);

	return (
		<Marker
			position={[nation.lat, nation.long]}
			icon={icon}
			eventHandlers={{
				click: () => onclick(nation),
				popupclose: () => unlock_map(),
			}}
		/>
	);
}

export default Nation_marker;
