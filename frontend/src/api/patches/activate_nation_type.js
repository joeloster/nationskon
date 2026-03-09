import fetcher from "../../misc/fetcher.js";

async function activate_nation_type(body) {
    const res = await fetcher("activate_nation_type", "PATCH", body);

    return res.ok;
}

export default activate_nation_type;
