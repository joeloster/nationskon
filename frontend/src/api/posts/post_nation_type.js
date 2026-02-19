import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function post_nation_type(body) {
    const res = await fetcher(`${base_url}/api/post_nation_type`, "POST", body);

    return res.ok;
}

export default post_nation_type;
