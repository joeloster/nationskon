import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function delete_nation_type(event_id) {
    const res = await fetcher(`${BASE_URL}/api/delete_nation_type/${event_id}`, "DELETE");
    return res.ok;
}

export default delete_nation_type;
