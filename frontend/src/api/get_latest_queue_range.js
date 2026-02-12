import fetcher from "./fetcher.js";
import { base_url } from "../misc/base_url.js";

async function get_latest_queue_range(nation_id) {
    console.log(nation_id);

    try {
        const data = await fetcher(`${base_url}/api/get_latest_queue_range/${nation_id}`, "GET");

        return data.data;
    } catch (error) {
        console.log(error);
        return false;
    }
}

export default get_latest_queue_range;
