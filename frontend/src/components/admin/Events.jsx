import { useState, useEffect } from "react";

import { use_admin_page_context } from "../../contexts/Admin_page_context.jsx";
import Add_icon from "../../icons/Add_icon.jsx";
import X_icon from "../../icons/X_icon.jsx";
import Event_type from "./Event_type.jsx";
import Create_event_panel from "./Create_event_panel.jsx";

import get_all_nation_types from "../../api/gets/get_all_nation_types.js";
import load_data from "../../misc/load_data.js";
import Loader from "../Loader.jsx";

function Events({ nation }) {
    const { active_event } = use_admin_page_context();

    const [events, set_events] = useState([]);
    const [active_create, set_active_create] = useState(false);
    const [reload, set_reload] = useState(false);

    const [is_loading, set_is_loading] = useState(true);

    const events_to_load = events.filter((e) => e.name != active_event.name);

    useEffect(() => {
        load_data({ nation_id: nation.id, getter: get_all_nation_types, setter: set_events, loader: set_is_loading });
    }, [reload, active_create]);

    if (is_loading)
        return (
            <div className="flex h-full justify-center items-center">
                <Loader color="#2563eb" size={40} />
            </div>
        );

    return (
        <div className="flex flex-col gap-4 w-full text-gray-700">
            <div className="flex items-center justify-between h-16">
                {nation.name ? <p className="text-lg">Event på {nation.name}</p> : <Loader color="#2563eb" size={20} />}

                <button
                    onClick={() => set_active_create((prev) => !prev)}
                    className={`text-center p-2 rounded-lg ${active_create ? "bg-transparent" : "bg-blue-600 text-white"}`}
                >
                    {active_create ? <X_icon /> : <Add_icon />}
                </button>
            </div>

            {active_create && <Create_event_panel callback={set_active_create} />}

            {events_to_load.length > 0 ? (
                <div className="flex flex-col gap-2">
                    {events_to_load.map((e) => {
                        if (e.name !== active_event.name)
                            return <Event_type key={e.id} event={e} callback={set_reload} />;
                    })}
                </div>
            ) : (
                <div
                    onClick={() => set_active_create((prev) => !prev)}
                    className={`grow flex flex-col gap-2 justify-center items-center hover:cursor-pointer ${active_create && "hidden"}`}
                >
                    <img src="/empty_box.png" alt="" style={{ width: 50 }} />
                    <p className="text-gray-400 text-sm">Lägg till ett event</p>
                </div>
            )}
        </div>
    );
}

export default Events;
