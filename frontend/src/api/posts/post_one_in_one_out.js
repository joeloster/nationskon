import fetcher from "../../misc/fetcher.js";

async function post_one_in_one_out(body) {
    const res = await fetcher(`post_one_in_one_out`, "POST", body);

    return res.ok;
}

export default post_one_in_one_out;
