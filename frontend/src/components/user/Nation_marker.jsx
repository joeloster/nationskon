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

	// fixa en lunch icon
	const icon = generate_logo(
		nation_type.type ? (nation_type.type === "pub" ? "/pins/bar.png" : "/pins/klubb.png") : "/pins/nation.png",
	);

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
