import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function post_nation_type(body) {
    const res = await fetcher(`/api/post_nation_type`, "POST", body);

    return res.ok;
}

export default post_nation_type;
