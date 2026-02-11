import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useRef } from "react";

import Club_icon from "../icons/Club_icon.jsx";
import generate_logo from "../misc/generate_logo.js";

function Map({ nations }) {
    const map_ref = useRef(null);

    function pan_to_pos(elem) {
        if (!map_ref.current || !elem) return;

        map_ref.current.panTo([elem.lat, elem.long]);

        // ska denna funktionen också trigga en popup?
        // då kan elem.id användas för att hitta tider osv som ska finnas i popupen
    }

    return (
        <div className="h-full w-full">
            <MapContainer
                ref={map_ref}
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
                    return (
                        <Marker
                            key={n.id}
                            position={[n.lat, n.long]}
                            icon={generate_logo("/pub.png")}
                            // byt ut popupen här mot en egen popup som täcker större del av skärmen, centrera är fine under popup
                            eventHandlers={{
                                popupopen: () => {
                                    setTimeout(() => pan_to_pos(n), 100);
                                },
                            }}
                        >
                            <Popup>
                                <div className="flex flex-col">
                                    <p>{n.name}</p>
                                    <p>{n.address}</p>
                                </div>
                            </Popup>
                        </Marker>
                    );
                })}
            </MapContainer>
        </div>
    );
}

export default Map;
