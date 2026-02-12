import { useState, useEffect } from "react";

import Map from "../components/Map";
import Nav from "../components/Nav";
import get_all_nations from "../api/get_all_nations.js";
import { mock_nations } from "../misc/mock_nations.js";

function User_main_page() {
    const [nations, set_nations] = useState(mock_nations);
    const [view, set_view] = useState("list");

    function handle_view(view) {
        set_view(view);
    }

    // useEffect(() => {
    //     async function load_nations() {
    //         const res = await get_all_nations();

    //         if (!res) return;

    //         set_nations(res);
    //     }
    //     load_nations();
    // }, []);

    return (
        <div className="h-full w-full">
            <Nav callback={handle_view} view={view} />
            {view == "list" ? <></> : <Map nations={nations} />}
        </div>
    );
}

export default User_main_page;
