import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function delete_nation_type(event_id) {
    const res = await fetcher(`${base_url}/api/delete_nation_type/${event_id}`, "DELETE");
    return res.ok;
}

export default delete_nation_type;
