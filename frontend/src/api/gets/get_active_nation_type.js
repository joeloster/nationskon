import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function get_active_nation_type(nation_id) {
    const data = await fetcher(`${base_url}/api/get_active_nation_type/${nation_id}`, "GET");

    return data;
}

export default get_active_nation_type;
