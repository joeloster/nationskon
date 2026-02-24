import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function post_logout() {
    const res = await fetcher(`${BASE_URL}/api/logout`, "POST");

    return res.ok;
}

export default post_logout;
