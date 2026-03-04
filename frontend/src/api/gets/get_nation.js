import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function get_nation() {
    const data = await fetcher(`/api/get_nation`, "GET");

    return data;
}

export default get_nation;
