import fetcher from "../../misc/fetcher.js";

async function get_verification() {
    const res = await fetcher("verify", "GET");

    return res.ok;
}

export default get_verification;
