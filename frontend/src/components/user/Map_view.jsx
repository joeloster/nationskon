import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer } from "react-leaflet";
import { useState, useEffect, useRef } from "react";

import { MAP_KEY } from "../../misc/consts.js";
import { DEV_MAP_KEY } from "../../misc/consts.js";
import Nation_marker from "./Nation_marker.jsx";
import Droppy from "./Droppy.jsx";

function Map_view({ nations }) {
    const [locked_nation, set_locked_nation] = useState(null);

    const lund_bounds = [
        [55.65, 13.15],
        [55.75, 13.25],
    ];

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
                center={[55.708038, 13.205829]}
                maxBounds={lund_bounds}
                maxBoundsViscosity={0.5}
                zoom={15}
                minZoom={12}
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
                    url={`https://tile.jawg.io/jawg-streets/{z}/{x}/{y}{r}.png?access-token=${DEV_MAP_KEY}`}
                />
                {nations.map((n) => {
                    return (
                        <Nation_marker
                            key={n.id}
                            nation={n}
                            onclick={(nation) => {
                                lock_to_marker(nation);
                            }}
                            unlock_map={unlock_map}
                        />
                    );
                })}
            </MapContainer>
            {locked_nation && <Droppy nation={locked_nation} on_close={unlock_map} />}
        </div>
    );
}

export default Map_view;
