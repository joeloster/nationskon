import { useEffect, useState } from "react";
import load_data from "../../../misc/load_data";
import Nation_info from "../Nation_info";
import get_active_nation_type from "../../../api/gets/get_active_nation_type";

export default function Droppy({ nation, setter }) {
	const [nation_type, set_nation_type] = useState({});
	const [visible, set_visible] = useState(false);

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
		<>
			<div
				className={`absolute bottom-0 z-200 left-1/2 -translate-x-1/2 h-100! shadow-xl rounded-t-2xl w-full max-w-160 bg-white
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
			<button className="fixed inset-0 z-199 bg-transparent" onClick={() => setter(null)} />
		</>
	);
}
