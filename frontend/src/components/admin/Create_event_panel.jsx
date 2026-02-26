import { useEffect, useState } from "react";

import post_nation_type from "../../api/posts/post_nation_type.js";
import Loader from "../Loader.jsx";
import X_icon from "../../icons/X_icon.jsx";
import Check_icon from "../../icons/Check_icon.jsx";
import Pub_icon from "../../icons/Pub_icon.jsx";
import Club_icon from "../../icons/Club_icon.jsx";
import Time_range_picker from "./Time_range_picker.jsx";

function Create_event_panel({ callback }) {
    const [event_name, set_event_name] = useState("");
    const [event_type, set_event_type] = useState("");
    const [event_open_hours, set_event_open_hours] = useState("");
    const [button_content, set_button_content] = useState("Skapa event");

    const [start_hour, set_start_hour] = useState("00");
    const [start_min, set_start_min] = useState("00");
    const [end_hour, set_end_hour] = useState("00");
    const [end_min, set_end_min] = useState("00");

    async function create_event() {
        const event = {
            type: event_type,
            name: event_name,
            open_hours: event_open_hours,
        };

        set_button_content(<Loader color={"#FFFFFF"} size={20} />);
        const success = await post_nation_type(event);

        const message = success ? <Check_icon /> : <X_icon />;

        setTimeout(() => {
            set_button_content(message);
            setTimeout(() => {
                set_button_content("Skapa event");
                callback((prev) => !prev);
            }, 600);
        }, 600);
    }

    const is_disabled = event_name === "" || event_type === "" || event_open_hours === "";

    useEffect(() => {
        set_event_open_hours(`${start_hour}.${start_min} - ${end_hour}.${end_min}`);
    }, [start_hour, start_min, end_hour, end_min]);

    function Type_alt({ type, type_img }) {
        return (
            <button
                onClick={() => set_event_type(type)}
                className={`flex gap-2 items-center justify-center w-full p-2 rounded-lg border text-sm grow ${event_type === type ? "bg-gray-100 border-gray-300" : "bg-gray-50 border-gray-200"}`}
            >
                {type_img}
                {type === "pub" ? "Pub" : "Klubb"}
            </button>
        );
    }

    return (
        <div className="flex flex-col gap-6 p-2 text-gray-700">
            <div className="w-full flex flex-col gap-1">
                <p className="text-xs uppercase pl-1">Eventnamn</p>
                <input
                    value={event_name}
                    onChange={(e) => set_event_name(e.target.value)}
                    placeholder="namn"
                    type="text"
                    className="border border-gray-200 rounded-lg text-sm p-2 bg-gray-50 text-gray-500 outline-none focus:outline-none focus:border-gray-300 placeholder:text-xs w-full"
                />
            </div>

            <div className="flex flex-col gap-1">
                <p className="text-xs uppercase pl-1">Välj typ</p>
                <div className="flex gap-4">
                    <Type_alt type={"pub"} type_img={<Pub_icon size="16" />} />
                    <Type_alt type={"club"} type_img={<Club_icon size="16" />} />
                </div>
            </div>

            <Time_range_picker
                start_hour={start_hour}
                start_min={start_min}
                end_hour={end_hour}
                end_min={end_min}
                set_start_hour={set_start_hour}
                set_start_min={set_start_min}
                set_end_hour={set_end_hour}
                set_end_min={set_end_min}
            />

            <button
                disabled={is_disabled}
                className="flex justify-center items-center p-2 bg-blue-600 text-white rounded-lg disabled:opacity-50 h-10"
                onClick={() => create_event()}
            >
                {button_content}
            </button>
        </div>
    );
}

export default Create_event_panel;
