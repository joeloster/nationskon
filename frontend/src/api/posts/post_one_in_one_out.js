import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function post_one_in_one_out(body) {
    const res = await fetcher(`${BASE_URL}/api/post_one_in_one_out`, "POST", body);

    return res.ok;
}

export default post_one_in_one_out;
