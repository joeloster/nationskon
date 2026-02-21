import { useState, useEffect } from "react";

import load_data from "../../misc/load_data.js";
import get_active_nation_type from "../../api/gets/get_active_nation_type.js";
import get_one_in_one_out from "../../api/gets/get_one_in_one_out.js";
import post_one_in_one_out from "../../api/posts/post_one_in_one_out.js";
import post_queue_range from "../../api/posts/post_queue_range.js";
import { use_admin_page_context } from "../../contexts/Admin_page_context.jsx";
import Event_type from "./Event_type.jsx";
import Toggle from "../Toggle.jsx";
import Queue_range_alt from "./Queue_range_alt.jsx";
import Loader from "../Loader.jsx";
import X_icon from "../../icons/X_icon.jsx";
import Check_icon from "../../icons/Check_icon.jsx";

function Active_event_control_panel({ nation }) {
    const { active_event, set_active_event } = use_admin_page_context();
    const [updated_range, set_updated_range] = useState("");
    const [updated_oioo, set_updated_oioo] = useState(false);
    const [values_updated, set_values_updated] = useState(false);
    const [button_content, set_button_content] = useState("Uppdatera");

    const [is_loading_ooio, set_is_loading_ooio] = useState(true);
    const [is_loading_event, set_is_loading_event] = useState(true);

    useEffect(() => {
        if (!nation?.id) return;

        load_data({
            nation_id: nation.id,
            getter: get_active_nation_type,
            setter: set_active_event,
            loader: set_is_loading_event,
        });
    }, [nation?.id]);

    useEffect(() => {
        if (!nation?.id || !active_event?.id) return;

        load_data({
            nation_id: nation.id,
            event_id: active_event.id,
            getter: get_one_in_one_out,
            setter: set_updated_oioo,
            loader: set_is_loading_ooio,
        });
    }, [nation?.id, active_event?.id]);

    function handle_one_in_one_out() {
        set_updated_oioo((prev) => !prev);
        set_values_updated(true);
    }

    function handle_queue_range(range) {
        set_updated_range(range);
        set_values_updated(true);
    }

    async function handle_update() {
        set_button_content(<Loader color={"#FFFFFF"} size={20} />);
        const res_one = await post_one_in_one_out({ one_in_one_out: updated_oioo, event_id: active_event.id });
        let res_two = true;
        if (updated_range !== "") {
            res_two = await post_queue_range({ queue_range: updated_range, event_id: active_event.id });
        }

        const success = res_one && res_two;
        const message = success ? <Check_icon /> : <X_icon />;

        setTimeout(() => {
            set_button_content(message);
            setTimeout(() => {
                set_button_content("Uppdatera");
                set_updated_range("");
                set_values_updated(false);
            }, 600);
        }, 600);
    }

    const ranges = Array.from({ length: 8 }, (_, i) => {
        const lower = i === 0 ? 0 : i * 20 - 10;
        const higher = lower === 0 ? 10 : lower + 20;
        return (
            <Queue_range_alt
                key={`${nation.id}-${i}`}
                callback={handle_queue_range}
                value={updated_range}
                range={`${lower}-${higher}`}
            />
        );
    });

    // if (is_loading_event)
    //     return (
    //         <div className="flex h-full justify-center items-center">
    //             <Loader color="#2563eb" size={40} />
    //         </div>
    //     );

    if (!active_event.name)
        return (
            <div className="flex flex-col w-full gap-4">
                <div className="md:h-19"></div>
                <div className="grow flex flex-col gap-2 items-center justify-center">
                    <img src="/exclamation_mark.png" alt="" style={{ width: 50 }} />
                    <p className="text-gray-400 text-sm">Så fort du aktiverar ett event uppdateras vyn</p>
                </div>
            </div>
        );

    return (
        <div className="flex flex-col gap-4 w-full">
            <p className="flex items-center text-lg h-16">Aktivt event</p>
            <div className="grow flex flex-col gap-2">
                <Event_type event={active_event} />

                <div className="grow flex flex-col rounded-lg shadow border border-gray-100 bg-gray-50 p-4 gap-4">
                    <div className="flex items-center gap-4">
                        <p>En in en ut</p>

                        {is_loading_ooio ? (
                            <Loader color="#2563eb" size={20} />
                        ) : (
                            <Toggle size={35} setter={handle_one_in_one_out} defaultOn={updated_oioo} />
                        )}
                    </div>

                    <div className="flex flex-col gap-2">
                        <p>Uppskatta kölängden</p>
                        <div className="flex flex-wrap gap-1">{ranges}</div>
                    </div>

                    <button
                        disabled={!values_updated}
                        onClick={handle_update}
                        className="flex justify-center items-center p-2 bg-blue-600 text-white rounded-lg disabled:opacity-50 h-10"
                    >
                        {button_content}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Active_event_control_panel;
