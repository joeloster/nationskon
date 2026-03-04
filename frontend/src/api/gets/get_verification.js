import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function get_verification() {
    const res = await fetcher(`/api/verify`, "GET");

    return res.ok;
}

export default get_verification;
