import fetcher from "../../misc/fetcher.js";
import { BASE_URL } from "../../misc/consts.js";

async function update_active_event_comment(body) {
    const res = await fetcher(`${BASE_URL}/api/update_event_comment`, "PATCH", body);

    return res.ok;
}

export default update_active_event_comment;
