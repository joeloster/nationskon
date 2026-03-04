import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function get_all_nations() {
    const data = await fetcher(`/api/get_all_nations`, "GET");

    return data;
}

export default get_all_nations;
