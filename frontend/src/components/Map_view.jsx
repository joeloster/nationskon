import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useRef, useState, useEffect } from "react";

import generate_logo from "../misc/generate_logo.js";
import get_active_nation_type from "../api/get_active_nation_type.js";
import { load_data } from "../misc/load_data.js";
import Nation_info from "./Nation_info.jsx";

function Map_view({ nations }) {
    const [locked_nation, set_locked_nation] = useState(null);
    const map_ref = useRef(null);
    let map = map_ref.current;

    function lock_to_marker(nation) {
        if (!map || !nation) return;

        set_locked_nation(nation);

        map.setView([nation.lat, nation.long], map.getZoom());
        map.dragging.disable();
    }

    function unlock_map() {
        if (!map) return;

        map.dragging.enable();
        set_locked_nation(null);
    }

    useEffect(() => {
        if (!map || !locked_nation) return;

        map.setView([locked_nation.lat, locked_nation.long], map.getZoom());

        const handle_zoom = () => {
            map.setView([locked_nation.lat, locked_nation.long], map.getZoom());
        };

        map.on("zoom", handle_zoom);

        return () => {
            map.off("zoom", handle_zoom);
        };
    }, [locked_nation]);

    return (
        <div className="h-full w-full">
            <MapContainer
                ref={map_ref}
                whenReady={(e) => {
                    map = e.target;
                }}
                center={[55.7029, 13.2047]}
                zoom={14}
                scrollWheelZoom={true}
                zoomControl={false}
                attributionControl={false}
                style={{
                    height: "100%",
                    width: "100%",
                    zIndex: 2,
                    borderRadius: "6px",
                    backgroundColor: "#f1ede8",
                }}
            >
                <TileLayer
                    attribution='&copy; <a href="http://jawg.io">Jawg</a>'
                    url="https://tile.jawg.io/jawg-streets/{z}/{x}/{y}{r}.png?access-token=REDACTED_JAWG_KEY"
                />
                {nations.map((n) => {
                    const [nation_type, set_nation_type] = useState({});

                    // useEffect(() => {
                    //     load_data(n.id, get_active_nation_type, set_nation_type);
                    // }, []);

                    if (nation_type.type) {
                        return (
                            <Marker
                                key={n.id}
                                position={[n.lat, n.long]}
                                icon={generate_logo(nation_type.type == "pub" ? "/pub.png" : "/club.png")}
                                eventHandlers={{
                                    click: () => lock_to_marker(n),
                                    popupclose: () => unlock_map(),
                                }}
                            >
                                <Popup className="popup" offset={[0, 350]}>
                                    <div className="flex flex-col h-full gap-2">
                                        <Nation_info
                                            nation={n}
                                            type={nation_type}
                                            wrapper_style={"flex flex-col gap-2 h-60"}
                                        />
                                    </div>
                                </Popup>
                            </Marker>
                        );
                    } else {
                        return (
                            <Marker
                                key={n.id}
                                position={[n.lat, n.long]}
                                // icon={generate_logo()}
                                eventHandlers={{
                                    click: () => lock_to_marker(n),
                                    popupclose: () => unlock_map(),
                                }}
                            >
                                <Popup className="popup" offset={[0, 350]}>
                                    <div className="flex flex-col h-full gap-2">
                                        <Nation_info nation={n} wrapper_style={"flex flex-col gap-2 h-60"} />
                                    </div>
                                </Popup>
                            </Marker>
                        );
                    }
                })}
            </MapContainer>
        </div>
    );
}

export default Map_view;
