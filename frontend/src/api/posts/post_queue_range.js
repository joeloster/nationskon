import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function post_queue_range(body) {
    const res = await fetcher(`${base_url}/api/post_queue_range`, "POST", body);

    return res.ok;
}

export default post_queue_range;
