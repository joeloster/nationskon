import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function post_login(body) {
    const res = await fetcher(`${BASE_URL}/api/login`, "POST", body);

    return res.ok;
}

export default post_login;
