import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function delete_active_nation_type() {
    const res = await fetcher(`${base_url}/api/delete_active_nation_type`, "DELETE");

    return res.ok;
}

export default delete_active_nation_type;
