import { base_url } from "../misc/base_url.js";
import fetcher from "../misc/fetcher.js";

async function get_nation() {
    try {
        const data = await fetcher(`${base_url}/api/get_nation`);

        if (!data) throw new Error();

        return data.data;
    } catch (error) {
        console.log(error);
        return false;
    }
}

export default get_nation;
