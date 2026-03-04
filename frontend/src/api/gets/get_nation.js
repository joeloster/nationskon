import fetcher from "../../misc/fetcher.js";

async function get_nation() {
    const data = await fetcher(`get_nation`, "GET");

    return data;
}

export default get_nation;
