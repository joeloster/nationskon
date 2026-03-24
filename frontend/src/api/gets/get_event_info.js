import fetcher from "../../misc/fetcher.js";

async function get_event_info(nation_id, event_id, event_type) {
	const data = await fetcher(`get_event_info/${nation_id}/${event_id}/${event_type}`, "GET");

	return data;
}

export default get_event_info;
