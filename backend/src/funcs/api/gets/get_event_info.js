import { select_crowd_level, select_one_in_one_out, select_active_event_comment } from "../queries.js";

function get_event_info(req, res) {
	try {
		const { nation_id, event_id, event_type } = req.params;

		const crowd_level = select_crowd_level(nation_id, event_id);

		const one_in_one_out =
			event_type === "club"
				? select_one_in_one_out(nation_id, event_id)
				: { one_in_one_out: undefined, updated_at: "" };

		const comment = select_active_event_comment(nation_id, event_id);

		const data = {
			crowd_level,
			one_in_one_out,
			comment,
		};

		return res.status(200).json(data);
	} catch (error) {
		console.log(error);
		return res.status(500).json({ messeage: "Internal server error" });
	}
}

export default get_event_info;
