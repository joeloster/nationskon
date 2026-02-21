import { useState, useEffect } from "react";

import get_nation from "../api/gets/get_nation.js";
import load_data from "../misc/load_data.js";
import Loader from "../components/Loader.jsx";
import Events from "../components/admin/Events.jsx";
import Active_event_control_panel from "../components/admin/Active_event_control_panel.jsx";

function Admin_page() {
    const [nation, set_nation] = useState({});
    const [is_loading, set_is_loading] = useState(true);

    useEffect(() => {
        load_data({ getter: get_nation, setter: set_nation, loader: set_is_loading });
    }, []);

    if (is_loading)
        return (
            <div className="flex h-full justify-center items-center">
                <Loader color="#2563eb" size={40} />
            </div>
        );

    return (
        <div className="p-6 flex flex-col gap-6 h-full w-full bg-white">
            {nation.name ? (
                <div className="flex items-center gap-4">
                    <img src={nation.logo_url} alt="" style={{ width: 80 }} />
                    <div className="flex flex-col">
                        <p className="text-2xl">{nation.name}</p>
                        <p>{"Inloggad som: < placeholder >"}</p>
                    </div>
                </div>
            ) : (
                <Loader color="#2563eb" size={20} />
            )}

            <div className="grid md:grid-cols-2 gap-4 h-full w-full">
                <div className="flex justify-center p-3 bg-blue-50 rounded-lg">
                    <Active_event_control_panel nation={nation} />
                </div>
                <div className="flex justify-center p-3 bg-blue-50 rounded-lg">
                    <Events nation={nation} />
                </div>
            </div>
        </div>
    );
}

export default Admin_page;
