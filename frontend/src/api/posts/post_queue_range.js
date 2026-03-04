import fetcher from "../../misc/fetcher.js";

async function post_queue_range(body) {
    const res = await fetcher(`post_queue_range`, "POST", body);

    return res.ok;
}

export default post_queue_range;
