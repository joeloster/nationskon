import L from "leaflet";

// denna kan också vara dynamisk och passas in som parameter beroende på vad som passar bilden
const ICON_SIZE = 46;

function generate_logo(logo_url) {
    if (logo_url === "") return;

    return L.icon({
        iconUrl: logo_url,
        iconSize: [ICON_SIZE, ICON_SIZE],
        iconAnchor: [ICON_SIZE / 2, ICON_SIZE],
        popupAnchor: [0, -ICON_SIZE],
    });
}

export default generate_logo;
