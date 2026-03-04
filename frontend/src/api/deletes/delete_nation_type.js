import fetcher from "../../misc/fetcher.js";

async function delete_nation_type(event_id) {
    const res = await fetcher(`delete_nation_type/${event_id}`, "DELETE");
    return res.ok;
}

export default delete_nation_type;
