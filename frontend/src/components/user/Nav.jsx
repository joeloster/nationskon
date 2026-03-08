import { useState, useEffect } from "react";

import { use_user_page_context } from "../../contexts/User_page_context.jsx";
import Toggle from "../Toggle.jsx";
import Map_icon from "../../icons/Map_icon.jsx";
import List_icon from "../../icons/List_icon.jsx";

function Nav() {
    const { set_view } = use_user_page_context();
    const [bool, set_bool] = useState(() => {
        return localStorage.getItem("view") === "map";
    });

    useEffect(() => {
        const view = bool ? "map" : "list";
        set_view(view);
        localStorage.setItem("view", view);
    }, [bool]);
    return (
        <div className="fixed bottom-4 z-10 bg-transparent flex justify-center w-full pointer-events-none">
            <Toggle
                size={70}
                value={bool}
                setter={() => set_bool((prev) => !prev)}
                iconA={<List_icon />}
                iconB={<Map_icon />}
            />
        </div>
    );
}

export default Nav;
