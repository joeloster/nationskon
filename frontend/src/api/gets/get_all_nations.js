import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function get_all_nations() {
    const data = await fetcher(`${base_url}/api/get_all_nations`, "GET");

    return data;
}

export default get_all_nations;
