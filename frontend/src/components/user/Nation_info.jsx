import { useState, useEffect } from "react";

import get_event_info from "../../api/gets/get_event_info.js";
import { use_user_page_context } from "../../contexts/User_page_context.jsx";
import One_in_one_out_icon from "../../icons/One_in_one_out_icon.jsx";
import Time_table_item from "./Time_table_item.jsx";
import No_event_icon from "../../icons/No_event_icon.jsx";
import Clock_icon from "../../icons/Clock_icon.jsx";
import Map_icon from "../../icons/Map_icon.jsx";
import Comment_icon from "../../icons/Comment_icon.jsx";
import Pub_icon from "../../icons/Pub_icon.jsx";
import Club_icon from "../../icons/Club_icon.jsx";
import Lunch_icon from "../../icons/Lunch_icon.jsx";
import Table_icon from "../../icons/Table_icon.jsx";
import Report_icon from "../../icons/Report_icon.jsx";
import Report_popup from "./Report_popup.jsx";

function Nation_info({ nation, type, wrapper_style, report_popup_ref }) {
	const { view } = use_user_page_context();
	const [queue_range, set_queue_range] = useState({});
	const [one_in_one_out, set_one_in_one_out] = useState({ one_in_one_out: false, updated_at: "" });
	const [comment, set_comment] = useState({ comment: "", updated_at: "" });
	const [table_availability, set_table_availability] = useState({ availability: "", created_at: "" });
	const [show_report_popup, set_show_report_popup] = useState(false);

	const one_in_one_out_included = type && type.type === "club";
	const table_availability_included = type && (type.type === "pub" || type.type === "lunch");

	const times = [
		queue_range?.created_at,
		comment?.updated_at,
		one_in_one_out?.updated_at,
		table_availability?.created_at,
	]
		.filter(Boolean)
		.map((t) => new Date(t + "Z"));

	const activated_event_time = new Date(type?.updated_at + "Z");

	const latest_time = new Date(Math.max(...times, activated_event_time));

	const local_time = latest_time.toLocaleString("sv-SE", {
		timeZone: "Europe/Stockholm",
	});

	const updated_at = local_time.slice(-8).slice(0, 5);

	useEffect(() => {
		async function load_event_info() {
			if (!nation?.id || !type?.id) return;

			const res = await get_event_info(nation.id, type && type.id, type && type.type);

			if (res.ok) {
				const { one_in_one_out, queue_range, comment, table_availability } = res.data;

				if (one_in_one_out.one_in_one_out !== undefined)
					set_one_in_one_out(one_in_one_out ?? { one_in_one_out: false, updated_at: "" });

				if (table_availability.availability !== undefined)
					set_table_availability(table_availability ?? { availability: "", created_at: "" });

				set_queue_range(queue_range ?? {});
				set_comment(comment ?? { comment: "", updated_at: "" });
			}
		}

		load_event_info();
	}, [nation?.id, type?.id]);

	function no_updates_text() {
		if (!queue_range.queue_range && !one_in_one_out.one_in_one_out && !comment.comment && one_in_one_out_included) {
			return <p className="px-1 text-gray-500 text-sm">Ingen registrerad uppskattning av köläget</p>;
		} else if (
			!queue_range.queue_range &&
			!table_availability.availability &&
			!comment.comment &&
			table_availability_included
		) {
			return <p className="px-1 text-gray-500 text-sm">Ingen registrerad uppskattning av platssituationen</p>;
		}
	}

	if (type) {
		return (
			<div className={wrapper_style + " overflow-y-auto"}>
				<Report_popup
					report_popup_ref={report_popup_ref}
					nation={nation}
					event_type={type}
					is_open={show_report_popup}
					setter={set_show_report_popup}
				/>
				<div
					className={`flex flex-col gap-6 p-4 items-start bg-gray-50 ${view === "list" ? "rounded-t-lg" : "rounded-t-2xl"}`}
				>
					<div className="flex flex-col gap-4 w-full">
						<div className="flex gap-6 w-full">
							<img src={`/nationer/${nation.logo_url}`} alt="" style={{ width: 60, height: 60 }} />
							<div className="flex flex-col w-full">
								<div className="flex justify-between items-center">
									<p className="text-xl md:text-2xl font-semibold">{nation.name}</p>

									<div className="rounded-full bg-green-50 border border-gray-100 py-0.5 px-3 text-green-600 text-sm">
										aktiv
									</div>
								</div>
								<div className="flex items-center gap-2 text-gray-600">
									{type.type === "pub" ? (
										<Pub_icon size="18" />
									) : type.type === "club" ? (
										<Club_icon size="18" />
									) : (
										<Lunch_icon size="18" />
									)}
									<p className="break-all">{type.name}</p>
								</div>
							</div>
						</div>
					</div>

					<div className="flex flex-col gap-1 w-full">
						<div className="flex items-center gap-3 text-green-600">
							<Map_icon size="20" />
							<p className="text-gray-500">{nation.address}</p>
						</div>
						<div className="flex items-center justify-between">
							<div className="flex items-center gap-3 text-green-600">
								<Clock_icon size="20" />
								<p className="text-gray-500">{type.open_hours}</p>
							</div>
							<button onClick={() => set_show_report_popup(true)} className="text-gray-500 pr-2">
								<Report_icon size="20" />
							</button>
						</div>
					</div>
				</div>
				<div className="flex flex-col gap-4 p-4">
					{updated_at && (
						<p className="text-sm text-gray-500 px-1">
							Uppdaterad <span>{updated_at}</span>
						</p>
					)}
					<div className="flex items-center gap-2">
						{queue_range.queue_range && <Time_table_item queue_range={queue_range.queue_range} />}

						{one_in_one_out_included && one_in_one_out.one_in_one_out && (
							<div className="flex gap-4 items-center rounded-full bg-red-50 py-0.5 px-3 text-red-500 w-fit">
								<One_in_one_out_icon size="22" />
								<p className="text-lg">En in en ut</p>
							</div>
						)}

						{table_availability_included && table_availability.availability && (
							<div className="flex gap-4 items-center rounded-full bg-purple-50 py-0.5 px-3 text-purple-600 w-fit">
								<Table_icon size="26" />
								<p className="text-lg">{table_availability.availability}</p>
							</div>
						)}
					</div>

					{no_updates_text()}

					{comment.comment !== "" && (
						<div className="flex items-start gap-2 px-1 text-gray-500">
							<div>
								<Comment_icon size="24" />
							</div>

							<p className="break-all">{comment.comment}</p>
						</div>
					)}
				</div>
			</div>
		);
	}

	return (
		<div className={wrapper_style}>
			<div className="flex gap-6 p-4 items-center">
				<img src={`/nationer/${nation.logo_url}`} alt="" style={{ width: 60, height: 60 }} />
				<div className="flex flex-col gap-2">
					<p className="text-xl md:text-2xl font-semibold">{nation.name}</p>
					<div className="flex items-center gap-3 text-green-600">
						<Map_icon size="20" />
						<p className="text-gray-500">{nation.address}</p>
					</div>
				</div>
			</div>
			<div className="grow flex flex-col gap-1 items-center justify-center pt-6 pb-2">
				<No_event_icon size="30" />
				<p>Inget aktivt event</p>
			</div>
		</div>
	);
}

export default Nation_info;
