import fetcher from "../../misc/fetcher.js";

async function deactivate_nation_type(body) {
    const res = await fetcher("deactivate_nation_type", "PATCH", body);

    return res.ok;
}

export default deactivate_nation_type;
