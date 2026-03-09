import fetcher from "../../misc/fetcher.js";

async function update_active_event_comment(body) {
    const res = await fetcher("update_event_comment", "PATCH", body);

    return res.ok;
}

export default update_active_event_comment;
