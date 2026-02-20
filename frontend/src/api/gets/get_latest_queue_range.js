import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function get_latest_queue_range(nation_id, event_id) {
    const data = await fetcher(`${base_url}/api/get_latest_queue_range/${nation_id}/${event_id}`, "GET");

    return data;
}

export default get_latest_queue_range;
