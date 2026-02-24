import { useState } from "react";
import { use_admin_page_context } from "../../contexts/Admin_page_context.jsx";
import { capitalize } from "../../misc/capitalize.js";
import activate_nation_type from "../../api/patches/activate_nation_type.js";
import deactivate_nation_type from "../../api/patches/deactivate_nation_type.js";
import delete_nation_type from "../../api/deletes/delete_nation_type.js";

import Loader from "../Loader.jsx";
import X_icon from "../../icons/X_icon.jsx";
import Check_icon from "../../icons/Check_icon.jsx";
import Delete_icon from "../../icons/Delete_icon.jsx";

function Event_type({ event, callback }) {
    const { active_event, set_active_event } = use_admin_page_context();

    const [activate_button_content, set_activate_button_content] = useState("aktivera");
    const [deactivate_button_content, set_deactivate_button_content] = useState("avaktivera");
    const [delete_button_content, set_delete_button_content] = useState("Säker ?");
    const [delete_step, set_delete_step] = useState(false);

    async function activate_event() {
        set_activate_button_content(<Loader color="#2563eb" size={16} />);
        const success = await activate_nation_type({ event_id: event.id });

        const message = success ? <Check_icon size="20" /> : <X_icon size="20" />;

        setTimeout(() => {
            set_activate_button_content(message);
            setTimeout(() => {
                set_activate_button_content("aktivera");
                set_active_event(event);
            }, 600);
        }, 600);
    }

    async function deactivate_event() {
        set_deactivate_button_content(<Loader color="#e7000b" size={16} />);
        const success = await deactivate_nation_type({ event_id: event.id });

        const message = success ? <Check_icon size="20" /> : <X_icon size="20" />;

        setTimeout(() => {
            set_deactivate_button_content(message);
            setTimeout(() => {
                set_deactivate_button_content("aktivera");
                set_active_event({});
            }, 600);
        }, 600);
    }

    function next_step() {
        set_delete_step(true);
        setTimeout(() => {
            set_delete_step(false);
        }, 3000);
    }

    async function delete_event() {
        set_delete_button_content(<Loader color="#e7000b" size={16} />);
        const success = await delete_nation_type(event.id);

        const message = success ? <Check_icon size="20" /> : <X_icon size="20" />;

        setTimeout(() => {
            set_delete_button_content(message);
            setTimeout(() => {
                set_delete_button_content("");
                callback((prev) => !prev);
            }, 600);
        }, 600);
    }

    if (event.name)
        return (
            <div className="flex flex-col gap-2 rounded-lg shadow border border-gray-100 bg-gray-50 h-auto w-full p-4">
                <div className="flex items-start justify-between gap-4">
                    <p className="text-lg text-blue-600 break-all">{event.name}</p>
                    {event.name === active_event.name ? (
                        <button
                            onClick={() => deactivate_event()}
                            className="flex justify-center min-w-20 text-red-600 hover:scale-105 pt-1"
                        >
                            {deactivate_button_content}
                        </button>
                    ) : (
                        <button
                            onClick={() => activate_event()}
                            className="flex justify-center min-w-20 text-blue-600 hover:scale-105 pt-1"
                        >
                            {activate_button_content}
                        </button>
                    )}
                </div>
                <div className="flex flex-col gap-1">
                    <p>{"Typ: " + capitalize(event.type)}</p>
                    <div className="flex justify-between items-center">
                        <p>{"Öppettider: " + event.open_hours}</p>

                        {event.name !== active_event.name && (
                            <div className="flex justify-end">
                                {!delete_step ? (
                                    <button onClick={next_step} className="flex justify-center w-20 h-6 text-gray-500">
                                        <Delete_icon size="20" />
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => delete_event()}
                                        className="flex justify-center w-20 h-6 text-red-600"
                                    >
                                        {delete_button_content}
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
}

export default Event_type;
