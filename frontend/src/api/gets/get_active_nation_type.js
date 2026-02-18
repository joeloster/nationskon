import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function get_active_nation_type(nation_id) {
    try {
        const data = await fetcher(`${base_url}/api/get_active_nation_type/${nation_id}`, "GET");

        if (!data) throw new Error();

        return data.data;
    } catch (error) {
        console.log(error);
        return false;
    }
}

export default get_active_nation_type;
