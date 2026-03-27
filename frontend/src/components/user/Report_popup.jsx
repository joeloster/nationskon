import { useState } from "react";
import { createPortal } from "react-dom";
import post_user_report from "../../api/posts/post_user_report.js";

import Check_icon from "../../icons/Check_icon.jsx";
import X_icon from "../../icons/X_icon.jsx";
import Send_icon from "../../icons/Send_icon.jsx";
import Loader from "../Loader.jsx";

function Report_popup({ nation, event_type, is_open, setter, report_popup_ref }) {
	const [value, set_value] = useState(null);
	const [button_content, set_button_content] = useState(
		<div className="flex items-center gap-2">
			<Send_icon size="20" />
			<p>Skicka feedback</p>
		</div>,
	);
	const value_options = [1, 2, 3, 4, 5];
	const colors = ["bg-green-300", "bg-yellow-200", "bg-orange-300", "bg-red-300", "bg-red-400"];

	function escape_popup() {
		setter(false);
		set_value(null);
		set_button_content(
			<div className="flex items-center gap-2">
				<Send_icon size="20" />
				<p>Skicka feedback</p>
			</div>,
		);
	}

	async function handle_report() {
		set_button_content(<Loader color={"#FFFFFF"} size={20} />);

		const success = await post_user_report({
			nation_id: nation.id,
			event_id: event_type.id,
			value: value,
		});

		const message = success ? <Check_icon /> : <X_icon />;

		setTimeout(() => {
			set_button_content(message);
			setTimeout(() => {
				escape_popup();
			}, 600);
		}, 600);
	}

	return createPortal(
		<div
			ref={report_popup_ref}
			onClick={() => escape_popup()}
			className={`
				fixed inset-0 z-20 flex items-center justify-center bg-transparent backdrop-blur-xs transition-opacity duration-300 ease-out 
				${is_open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
			`}
		>
			<div
				onClick={(e) => e.stopPropagation()}
				className={`
					flex flex-col justify-between h-1/2 w-full md:w-1/2
					z-30 bg-gray-50 border border-gray-200 rounded-lg shadow mx-4 p-6
					transition-all duration-100 ease-out
					${is_open ? "scale-100 opacity-100" : "scale-50 opacity-0"}
				`}
			>
				<div className="flex flex-col gap-1">
					<p className="text-2xl text-black">Feedback</p>
					<p className="text-gray-600">Hjälp oss förbättra din upplevelse</p>
				</div>

				<div className="flex flex-col gap-2">
					<p className="text-black mb-4">Hur dåligt stämmer prognosen överens med verkligheten?</p>
					<div className="flex justify-between text-xs uppercase text-gray-600">
						<p>Helt okej</p>
						<p>Mycket dåligt</p>
					</div>

					<div className="flex justify-between gap-4">
						{value_options.map((v, i) => {
							return (
								<button
									key={v}
									onClick={() => set_value(v)}
									className={`
										grow h-10 rounded-lg bg-gray-200
										${value === v && `${colors[i]} scale-110 transition-all duration-300`}
									`}
								>
									{v}
								</button>
							);
						})}
					</div>
				</div>

				<button
					disabled={value === null}
					onClick={() => handle_report()}
					className="w-full h-12 bg-blue-600 rounded-lg text-white flex items-center justify-center disabled:opacity-50"
				>
					{button_content}
				</button>
			</div>
		</div>,
		document.body,
	);
}

export default Report_popup;
