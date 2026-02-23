import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function deactivate_nation_type(body) {
    const res = await fetcher(`${BASE_URL}/api/deactivate_nation_type`, "PATCH", body);

    return res.ok;
}

export default deactivate_nation_type;
