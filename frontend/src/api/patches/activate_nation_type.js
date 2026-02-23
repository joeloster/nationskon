import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function activate_nation_type(body) {
    const res = await fetcher(`${BASE_URL}/api/activate_nation_type`, "PATCH", body);

    return res.ok;
}

export default activate_nation_type;
