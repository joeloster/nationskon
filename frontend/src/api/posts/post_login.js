import fetcher from "../../misc/fetcher.js";

async function post_login(body) {
    const res = await fetcher("login", "POST", body);

    return res.ok;
}

export default post_login;
