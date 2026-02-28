import { useState, useEffect } from "react";
import { Marker, Popup } from "react-leaflet";

import generate_logo from "../../misc/generate_logo.js";
import load_data from "../../misc/load_data.js";
import get_active_nation_type from "../../api/gets/get_active_nation_type.js";
import Nation_info from "./Nation_info.jsx";

function Nation_marker({ nation, lock_to_marker, unlock_map }) {
    const [nation_type, set_nation_type] = useState({});

    useEffect(() => {
        load_data({
            nation_id: nation.id,
            getter: get_active_nation_type,
            setter: set_nation_type,
        });
    }, [nation.id]);

    const icon = generate_logo(
        nation_type.type
            ? nation_type.type === "pub"
                ? "/pin-bar-red.png"
                : "/pin-klubb-red.png"
            : "/pin-nothing.png",
    );

    return (
        <Marker
            position={[nation.lat, nation.long]}
            icon={icon}
            eventHandlers={{
                click: () => lock_to_marker(nation),
                popupclose: () => unlock_map(),
            }}
        >
            <Popup className="popup" offset={[0, 380]} closeButton={false}>
                <div className="flex flex-col h-full gap-2">
                    <Nation_info
                        nation={nation}
                        type={nation_type.type ? nation_type : undefined}
                        wrapper_style="flex flex-col gap-2 min-h-85 h-full text-gray-700"
                    />
                </div>
            </Popup>
        </Marker>
    );
}

export default Nation_marker;
