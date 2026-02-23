import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function post_queue_range(body) {
    const res = await fetcher(`${BASE_URL}/api/post_queue_range`, "POST", body);

    return res.ok;
}

export default post_queue_range;
