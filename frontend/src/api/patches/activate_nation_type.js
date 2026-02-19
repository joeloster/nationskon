import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function activate_nation_type(body) {
    const res = await fetcher(`${base_url}/api/activate_nation_type`, "PATCH", body);

    return res.ok;
}

export default activate_nation_type;
