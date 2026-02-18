import { useState, useEffect } from "react";

import get_nation from "../api/gets/get_nation.js";
import load_data from "../misc/load_data.js";
import { use_admin_page_context } from "../contexts/Admin_page_context.jsx";
import Events from "../components/admin/Events.jsx";
import Active_event_control_panel from "../components/admin/Active_event_control_panel.jsx";

function Admin_page() {
    const { refresh } = use_admin_page_context();

    const [nation, set_nation] = useState({});

    useEffect(() => {
        load_data({ getter: get_nation, setter: set_nation });
    }, [refresh]);

    // loader
    if (!nation.name) return <div>waiting</div>;

    return (
        <div className="p-6 flex flex-col gap-6">
            <div className="flex items-center gap-4">
                <img src={nation.logo_url} alt="" style={{ width: 80 }} />
                <div className="flex flex-col">
                    <p className="text-2xl">{nation.name}</p>
                    <p>{"Inloggad som: < placeholder >"}</p>
                </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <div className="flex justify-center p-3 bg-gray-100 rounded-lg">
                    <Active_event_control_panel nation={nation} />
                </div>
                <div className="flex justify-center p-3 bg-gray-100 rounded-lg">
                    <Events nation={nation} />
                </div>
            </div>
        </div>
    );
}

export default Admin_page;
