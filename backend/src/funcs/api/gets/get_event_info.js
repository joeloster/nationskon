import {
	select_one_in_one_out,
	select_latest_queue_range,
	select_active_event_comment,
	select_table_availability,
} from "../queries.js";

function get_event_info(req, res) {
	try {
		const { nation_id, event_id, event_type } = req.params;

		const one_in_one_out =
			event_type === "club"
				? select_one_in_one_out(nation_id, event_id)
				: { one_in_one_out: undefined, updated_at: "" };

		const queue_range = select_latest_queue_range(nation_id, event_id);
		const comment = select_active_event_comment(nation_id, event_id);

		const table_availability =
			event_type === "pub" || event_type === "lunch"
				? select_table_availability(nation_id, event_id)
				: { availability: undefined, created_at: "" };

		const data = {
			one_in_one_out,
			queue_range,
			comment,
			table_availability,
		};

		return res.status(200).json(data);
	} catch (error) {
		console.log(error);
		return res.status(500).json({ messeage: "Internal server error" });
	}
}

export default get_event_info;
