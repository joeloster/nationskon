import { useState } from "react";

import Map from "../components/Map";
import get_all_nations from "../api/get_all_nations.js";
import { useEffect } from "react";

function User_main_page() {
    const [nations, set_nations] = useState([]);

    // useEffect(() => {
    //     async function load_nations() {
    //         const res = await get_all_nations();
    //         set_nations(res);
    //     }
    //     load_nations();
    // }, []);

    return <Map nations={nations} />;
}

export default User_main_page;
