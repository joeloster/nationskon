import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function post_one_in_one_out(body) {
    try {
        const res = await fetcher(`${base_url}/api/post_one_in_one_out`, "POST", body);

        if (!res) throw new Error();

        return true;
    } catch (error) {
        console.log(error);
        return false;
    }
}

export default post_one_in_one_out;
