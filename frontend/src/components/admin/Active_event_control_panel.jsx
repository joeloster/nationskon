import { useState, useEffect, useRef } from "react";

import load_data from "../../misc/load_data.js";
import get_active_nation_type from "../../api/gets/get_active_nation_type.js";
import get_event_info from "../../api/gets/get_event_info.js";
import post_crowd_level from "../../api/posts/post_crowd_level.js";
import post_one_in_one_out from "../../api/posts/post_one_in_one_out.js";
import update_active_event_comment from "../../api/patches/update_active_event_comment.js";
import { use_admin_page_context } from "../../contexts/Admin_page_context.jsx";
import Event_card from "./Event_card.jsx";
import Toggle from "../Toggle.jsx";
import Loader from "../Loader.jsx";
import X_icon from "../../icons/X_icon.jsx";
import Check_icon from "../../icons/Check_icon.jsx";
import Back_icon from "../../icons/Back_icon.jsx";

// måste refaktoriseras, delas upp, har inte orkat

function Active_event_control_panel({ nation }) {
	const comment_ref = useRef(null);
	const { active_event, set_active_event } = use_admin_page_context();
	const [button_content, set_button_content] = useState("Uppdatera");

	const [initial_crowd_level, set_initial_crowd_level] = useState(null);
	const [crowd_level, set_crowd_level] = useState(null);
	const [initial_oioo, set_initial_oioo] = useState(false);
	const [oioo, set_oioo] = useState(false);
	const [initial_comment, set_initial_comment] = useState("");
	const [comment, set_comment] = useState("");

	const [crowd_level_updated, set_crowd_level_updated] = useState(false);
	const [oioo_updated, set_oioo_updated] = useState(false);
	const [comment_updated, set_comment_updated] = useState(false);

	const [is_loading_event, set_is_loading_event] = useState(true);
	const [is_loading_ooio, set_is_loading_ooio] = useState(true);
	const [is_loading_comment, set_is_loading_comment] = useState(true);

	const values_updated = crowd_level_updated || oioo_updated || comment_updated;

	const ooio_included = active_event.type === "club";

	const show_reset_button_with_ooio_inc = (crowd_level_updated || oioo_updated || comment_updated) && ooio_included;
	const show_reset_button_with_ooio_not_inc = (crowd_level_updated || comment_updated) && !ooio_included;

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
		async function load_event_info() {
			if (!nation?.id || !active_event?.id) return;

			set_initial_crowd_level(null);
			set_crowd_level(null);
			set_initial_oioo(false);
			set_oioo(false);
			set_initial_comment("");
			set_comment("");

			try {
				const res = await get_event_info(nation.id, active_event.id, active_event.type);

				if (res.ok) {
					const { crowd_level, one_in_one_out, comment } = res.data;

					set_initial_crowd_level(crowd_level.level);
					set_crowd_level(crowd_level.level);

					if (one_in_one_out.one_in_one_out !== undefined) {
						set_initial_oioo(one_in_one_out.one_in_one_out ?? false);
						set_oioo(one_in_one_out.one_in_one_out ?? false);
					}

					set_initial_comment(comment.comment ?? "");
					set_comment(comment.comment ?? "");
				}
			} catch (error) {
				console.log(error);
			} finally {
				set_is_loading_ooio(false);
				set_is_loading_comment(false);
			}
		}

		load_event_info();
	}, [nation?.id, active_event?.id]);

	function reset_changes() {
		set_crowd_level_updated(false);
		set_oioo_updated(false);
		set_comment_updated(false);
		set_crowd_level(initial_crowd_level);
		set_oioo(initial_oioo);
		set_comment(initial_comment);
	}

	function handle_crowd_level(level) {
		set_crowd_level(level);
		set_crowd_level_updated(true);
	}

	function handle_one_in_one_out() {
		set_oioo((prev) => !prev);
		set_oioo_updated(true);
	}

	function handle_comment(comment) {
		set_comment(comment);
		set_comment_updated(true);
	}

	async function handle_update() {
		set_button_content(<Loader color={"#FFFFFF"} size={20} />);
		set_initial_crowd_level(crowd_level);
		set_initial_oioo(oioo);
		set_initial_comment(comment);

		let res_one = true;
		if (oioo_updated) {
			res_one = await post_one_in_one_out({ one_in_one_out: oioo, event_id: active_event.id });
		}

		let res_two = true;
		if (comment_updated) {
			res_two = await update_active_event_comment({
				comment: comment,
				event_id: active_event.id,
			});
		}

		let res_three = true;
		if (crowd_level_updated) {
			res_three = await post_crowd_level({
				crowd_level: crowd_level,
				event_id: active_event.id,
			});
		}

		const success = res_one && res_two && res_three;
		const message = success ? <Check_icon /> : <X_icon />;

		setTimeout(() => {
			set_button_content(message);
			setTimeout(() => {
				set_button_content("Uppdatera");
				set_crowd_level_updated(false);
				set_oioo_updated(false);
				set_comment_updated(false);
			}, 600);
		}, 600);
	}

	if (is_loading_event)
		return (
			<div className="flex h-full justify-center items-center">
				<Loader color="#2563eb" size={40} />
			</div>
		);

	if (!active_event.name)
		return (
			<div className="flex flex-col w-full gap-4">
				<div className="md:h-19"></div>
				<div className="flex flex-col gap-2 items-center justify-center h-full">
					<img src="/exclamation_mark.png" alt="inget aktivt event" style={{ width: 50 }} />
					<p className="text-gray-400 text-sm">Så fort du aktiverar ett event uppdateras vyn</p>
				</div>
			</div>
		);

	return (
		<div className="flex flex-col gap-4 w-full text-gray-700">
			<p className="flex items-center text-lg h-16">Aktivt event</p>
			<div className="flex flex-col gap-2">
				<Event_card event={active_event} />

				<div className="flex flex-col rounded-lg shadow border border-gray-100 bg-gray-50 p-4 gap-6">
					{ooio_included && (
						<div className="flex items-center justify-between">
							<div className="flex items-center gap-4">
								<p className="uppercase text-xs">En in en ut</p>

								{is_loading_ooio ? (
									<Loader color="#2563eb" size={20} />
								) : (
									<Toggle size={32} setter={handle_one_in_one_out} value={oioo} />
								)}
							</div>
							{show_reset_button_with_ooio_inc && (
								<button onClick={() => reset_changes()} className="pr-3 text-red-800">
									<Back_icon size="20" />
								</button>
							)}
						</div>
					)}

					<div className="flex flex-col gap-2">
						<div className="flex items-center justify-between">
							<div className="flex items-center gap-4 uppercase text-xs h-8">
								<p>Uppskatta trycket inne på nationen</p>
							</div>

							{show_reset_button_with_ooio_not_inc && (
								<button onClick={() => reset_changes()} className="pr-3 text-red-800">
									<Back_icon size="20" />
								</button>
							)}
						</div>
						<div className="flex flex-col gap-2 w-fit">
							<div className="flex justify-between uppercase text-xs">
								<p>Lågt</p>
								<p>Högt</p>
							</div>
							<div className="flex gap-6">
								<button
									value={1}
									onClick={() => handle_crowd_level(1)}
									className={`rounded-full h-6 w-6 bg-green-300 ${crowd_level === 1 && "scale-110 border-3 border-gray-400"}`}
								></button>
								<button
									onClick={() => handle_crowd_level(2)}
									className={`rounded-full h-6 w-6 bg-yellow-300 ${crowd_level === 2 && "scale-110 border-3 border-gray-400"}`}
								></button>
								<button
									onClick={() => handle_crowd_level(3)}
									className={`rounded-full h-6 w-6 bg-red-400 ${crowd_level === 3 && "scale-110 border-3 border-gray-400"}`}
								></button>
							</div>
						</div>
					</div>

					{is_loading_comment ? (
						<Loader color="#2563eb" size={20} />
					) : (
						<div className="flex flex-col gap-2">
							<p className="uppercase text-xs">Kommentera läget</p>
							<input
								ref={comment_ref}
								type="text"
								placeholder="t.ex. kön flyter på snabbt"
								value={comment}
								onChange={(e) => handle_comment(e.target.value)}
								onKeyDown={(e) => {
									if (e.key === "Enter") {
										comment_ref.current.blur();
									}
								}}
								className="w-full p-2 rounded-lg bg-gray-100 border border-gray-200 outline-none focus:outline-none focus:border-gray-300 placeholder:text-base text-base text-gray-500"
							/>
						</div>
					)}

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
