import { useState, useEffect } from "react";

import { use_user_page_context } from "../User_page_context.jsx";
import Nav from "../components/Nav";
import Map_view from "../components/Map_view";
import List_view from "../components/List_view";
import { load_nations } from "../misc/load_data.js";
import { mock_nations } from "../misc/mock_nations.js";

function User_main_page() {
    const [nations, set_nations] = useState(mock_nations);
    const { view } = use_user_page_context();

    // useEffect(() => {
    //     load_nations(set_nations);
    // }, []);

    return (
        <div className="h-full w-full">
            <Nav />
            {view == "list" ? <List_view nations={nations} /> : <Map_view nations={nations} />}
        </div>
    );
}

export default User_main_page;
