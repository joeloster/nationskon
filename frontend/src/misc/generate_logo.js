import L from "leaflet";
import { MAP_ICON_SIZE } from "./consts.js";

function generate_logo(logo_url) {
    if (logo_url === "") return;

    return L.icon({
        iconUrl: logo_url,
        iconSize: [MAP_ICON_SIZE, MAP_ICON_SIZE],
        iconAnchor: [MAP_ICON_SIZE / 2, MAP_ICON_SIZE],
        popupAnchor: [0, -MAP_ICON_SIZE],
    });
}

export default generate_logo;
