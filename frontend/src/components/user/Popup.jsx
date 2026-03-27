import { useState, useEffect, useRef } from "react";

import load_data from "../../misc/load_data.js";
import get_active_nation_type from "../../api/gets/get_active_nation_type.js";
import Nation_info from "./Nation_info.jsx";

function Popup({ nation, on_close }) {
	const [nation_type, set_nation_type] = useState({});
	const [visible, set_visible] = useState(false);

	const popup_ref = useRef(null);
	const report_popup_ref = useRef(null);

	useEffect(() => {
		function handle_click_outside(event) {
			const in_popup = popup_ref.current?.contains(event.target);
			const in_report_popup = report_popup_ref.current?.contains(event.target);

			if (!in_popup && !in_report_popup) {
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
			ref={popup_ref}
			className={`fixed bottom-0 z-10 left-1/2 -translate-x-1/2 h-85! rounded-t-2xl w-full max-w-160 bg-white
					transition-transform duration-300 ease-out flex flex-col
					${visible ? "translate-y-0" : "translate-y-full"}`}
		>
			<div className="overflow-y-auto">
				<Nation_info
					nation={nation}
					type={nation_type.type ? nation_type : undefined}
					wrapper_style="flex flex-col gap-2 text-gray-700"
					report_popup_ref={report_popup_ref}
				/>
			</div>
		</div>
	);
}

export default Popup;
