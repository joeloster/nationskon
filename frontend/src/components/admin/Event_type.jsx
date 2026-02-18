import { use_admin_page_context } from "../../contexts/Admin_page_context.jsx";
import { capitalize } from "../../misc/capitalize.js";
import post_active_nation_type from "../../api/posts/post_active_nation_type.js";
import delete_active_nation_type from "../../api/posts/delete_active_nation_type.js";

function Event_type({ event }) {
    const { active_event, set_active_event, refresher } = use_admin_page_context();

    async function activate_event() {
        const success = await post_active_nation_type(event);

        if (success) {
            console.log("det gick");
            set_active_event(event);
        } else {
            console.log("det gick inte");
        }
        refresher();
    }

    async function deactivate_event() {
        const success = await delete_active_nation_type();

        if (success) {
            set_active_event({});
        }
        refresher();
    }

    if (event.name)
        return (
            <div className="rounded-lg shadow border border-gray-100 bg-gray-50 h-auto w-full p-4">
                <div className="flex items-center justify-between">
                    <p className="text-lg text-blue-600">{event.name}</p>
                    {event.name === active_event.name ? (
                        <button onClick={() => deactivate_event({})} className="text-red-600 hover:scale-105">
                            avaktivera
                        </button>
                    ) : (
                        <button onClick={() => activate_event({})} className="text-blue-600 hover:scale-105">
                            aktivera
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
