import fetcher from "../../misc/fetcher.js";

async function post_logout() {
    const res = await fetcher("logout", "POST");

    return res.ok;
}

export default post_logout;
