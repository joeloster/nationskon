import fetcher from "../../misc/fetcher.js";

async function post_nation_type(body) {
    const res = await fetcher(`post_nation_type`, "POST", body);

    return res.ok;
}

export default post_nation_type;
