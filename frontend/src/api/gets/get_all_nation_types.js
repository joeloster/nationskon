import fetcher from "../../misc/fetcher.js";

async function get_all_nation_types(nation_id) {
    try {
        const data = await fetcher(`get_all_nation_types/${nation_id}`, "GET");

        return data;
    } catch (error) {
        console.log(error);
        return false;
    }
}

export default get_all_nation_types;
