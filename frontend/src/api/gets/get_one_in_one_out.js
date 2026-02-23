import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function get_one_in_one_out(nation_id, event_id) {
    const data = await fetcher(`${BASE_URL}/api/get_one_in_one_out/${nation_id}/${event_id}`, "GET");

    return data;
}

export default get_one_in_one_out;
