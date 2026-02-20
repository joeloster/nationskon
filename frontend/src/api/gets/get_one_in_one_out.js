import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function get_one_in_one_out(nation_id, event_id) {
    const data = await fetcher(`${base_url}/api/get_one_in_one_out/${nation_id}/${event_id}`, "GET");

    return data;
}

export default get_one_in_one_out;
