import { useState } from "react";
import { use_admin_page_context } from "../../contexts/Admin_page_context.jsx";
import { capitalize } from "../../misc/capitalize.js";
import post_active_nation_type from "../../api/posts/post_active_nation_type.js";
import delete_active_nation_type from "../../api/posts/delete_active_nation_type.js";

import Loader from "../Loader.jsx";
import X_icon from "../../icons/X_icon.jsx";
import Check_icon from "../../icons/Check_icon.jsx";

function Event_type({ event }) {
    const { active_event, set_active_event, refresher } = use_admin_page_context();

    const [activate_button_content, set_activate_button_content] = useState("aktivera");
    const [deactivate_button_content, set_deactivate_button_content] = useState("avaktivera");

    async function activate_event() {
        set_activate_button_content(<Loader color="#2563eb" size={16} />);
        const success = await post_active_nation_type(event);

        const message = success ? <Check_icon size="20" /> : <X_icon size="20" />;

        setTimeout(() => {
            set_activate_button_content(message);
            setTimeout(() => {
                set_activate_button_content("aktivera");
                set_active_event(event);
                refresher();
            }, 1000);
        }, 1000);
    }

    async function deactivate_event() {
        set_deactivate_button_content(<Loader color="#e7000b" size={16} />);
        const success = await delete_active_nation_type();

        const message = success ? <Check_icon size="20" /> : <X_icon size="20" />;

        setTimeout(() => {
            set_deactivate_button_content(message);
            setTimeout(() => {
                set_deactivate_button_content("aktivera");
                set_active_event({});
                refresher();
            }, 1000);
        }, 1000);
    }

    if (event.name)
        return (
            <div className="rounded-lg shadow border border-gray-100 bg-gray-50 h-auto w-full p-4">
                <div className="flex items-center justify-between">
                    <p className="text-lg text-blue-600">{event.name}</p>
                    {event.name === active_event.name ? (
                        <button
                            onClick={() => deactivate_event({})}
                            className="flex items-center justify-center w-20 text-red-600 hover:scale-105"
                        >
                            {deactivate_button_content}
                        </button>
                    ) : (
                        <button
                            onClick={() => activate_event({})}
                            className="flex items-center justify-center w-20 text-blue-600 hover:scale-105"
                        >
                            {activate_button_content}
                        </button>
                    )}
                </div>

                <p>{"Typ: " + capitalize(event.type)}</p>
                <p>{"Öppettider: " + event.open_hours}</p>
            </div>
        );

    return <p>Inget aktivt event</p>;
}

export default Event_type;
