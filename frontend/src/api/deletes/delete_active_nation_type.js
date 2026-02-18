import fetcher from "../../misc/fetcher.js";
import { base_url } from "../../misc/base_url.js";

async function delete_active_nation_type() {
    try {
        const res = await fetcher(`${base_url}/api/delete_active_nation_type`, "DELETE");

        if (!res) throw new Error();

        return true;
    } catch (error) {
        console.log(error);
        return false;
    }
}

export default delete_active_nation_type;
