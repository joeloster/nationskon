import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function post_one_in_one_out(body) {
    const res = await fetcher(`${base_url}/api/post_one_in_one_out`, "POST", body);

    return res.ok;
}

export default post_one_in_one_out;
