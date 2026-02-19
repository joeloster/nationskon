import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function get_nation() {
    const data = await fetcher(`${base_url}/api/get_nation`, "GET");

    return data;
}

export default get_nation;
