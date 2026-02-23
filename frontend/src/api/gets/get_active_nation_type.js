import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function get_active_nation_type(nation_id) {
    const data = await fetcher(`${BASE_URL}/api/get_active_nation_type/${nation_id}`, "GET");

    return data;
}

export default get_active_nation_type;
