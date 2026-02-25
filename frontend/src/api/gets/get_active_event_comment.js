import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function get_active_event_comment(nation_id, event_id) {
    const data = await fetcher(`${BASE_URL}/api/get_event_comment/${nation_id}/${event_id}`, "GET");

    return data;
}

export default get_active_event_comment;
