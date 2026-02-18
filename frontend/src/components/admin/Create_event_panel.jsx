import { useState } from "react";

import { use_admin_page_context } from "../../contexts/Admin_page_context.jsx";
import post_nation_type from "../../api/posts/post_nation_type.js";

function Create_event_panel({ callback }) {
    const { refresher } = use_admin_page_context();

    const [event_name, set_event_name] = useState("");
    const [event_type, set_event_type] = useState("");
    const [event_open_hours, set_event_open_hours] = useState("");

    async function create_event() {
        const event = {
            type: event_type,
            name: event_name,
            open_hours: event_open_hours,
        };

        const success = await post_nation_type(event);

        if (success) {
            refresher();
            callback(false);
        }
    }

    const is_disabled = event_name === "" || event_type === "" || event_open_hours === "";

    return (
        <div className="flex flex-col gap-2 p-2">
            <input
                value={event_name}
                onChange={(e) => set_event_name(e.target.value)}
                placeholder="namn"
                type="text"
                className="border border-gray-400 rounded-lg text-sm p-2"
            />
            <input
                value={event_type}
                onChange={(e) => set_event_type(e.target.value)}
                placeholder="pub eller club"
                type="text"
                className="border border-gray-400 rounded-lg text-sm p-2"
            />
            <input
                value={event_open_hours}
                onChange={(e) => set_event_open_hours(e.target.value)}
                placeholder="18.00 - 00.00"
                type="text"
                className="border border-gray-400 rounded-lg text-sm p-2"
            />
            <button
                disabled={is_disabled}
                className="text-center p-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
                onClick={() => create_event()}
            >
                Skapa event
            </button>
        </div>
    );
}

export default Create_event_panel;
