import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function get_latest_queue_range(nation_id, event_id) {
    const data = await fetcher(`${BASE_URL}/api/get_latest_queue_range/${nation_id}/${event_id}`, "GET");

    return data;
}

export default get_latest_queue_range;
