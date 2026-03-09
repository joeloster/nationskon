import { useState, useEffect, useRef } from "react";

import load_data from "../../misc/load_data.js";
import get_active_nation_type from "../../api/gets/get_active_nation_type.js";
import Nation_info from "./Nation_info.jsx";

export default function Droppy({ nation, on_close }) {
    const [nation_type, set_nation_type] = useState({});
    const [visible, set_visible] = useState(false);

    const droppy_ref = useRef(null);

    useEffect(() => {
        function handle_click_outside(event) {
            if (droppy_ref.current && !droppy_ref.current.contains(event.target)) {
                on_close();
            }
        }

        document.addEventListener("pointerdown", handle_click_outside);

        return () => {
            document.removeEventListener("pointerdown", handle_click_outside);
        };
    }, [on_close]);

    useEffect(() => {
        load_data({
            nation_id: nation.id,
            getter: get_active_nation_type,
            setter: set_nation_type,
        });
        const t = setTimeout(() => set_visible(true), 10);
        return () => clearTimeout(t);
    }, [nation.id]);

    return (
        <div
            ref={droppy_ref}
            className={`absolute bottom-0 z-10 left-1/2 -translate-x-1/2 h-100! shadow-2xl rounded-t-2xl w-full max-w-160 bg-white
					transition-transform duration-300 ease-out
					${visible ? "translate-y-0" : "translate-y-full"}`}
        >
            <div className="flex flex-col gap-2">
                <Nation_info
                    nation={nation}
                    type={nation_type.type ? nation_type : undefined}
                    wrapper_style="flex flex-col gap-2 text-gray-700 max-h-100"
                />
            </div>
        </div>
    );
}
