import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function Map({ nations }) {
    return (
        <div className="h-full w-full">
            <MapContainer
                center={[55.7029, 13.1947]}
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
                        <Marker key={n.id} position={[n.lat, n.long]}>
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
