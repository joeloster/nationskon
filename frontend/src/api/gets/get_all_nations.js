import fetcher from "../../misc/fetcher.js";

async function get_all_nations() {
    const data = await fetcher(`get_all_nations`, "GET");

    return data;
}

export default get_all_nations;
