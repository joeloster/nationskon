import fetcher from "../../misc/fetcher.js";

async function get_active_nation_type(nation_id) {
    const data = await fetcher(`get_active_nation_type/${nation_id}`, "GET");

    return data;
}

export default get_active_nation_type;
