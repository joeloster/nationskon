import { insert_user_report } from "../queries.js";

function post_user_report(req, res) {
	try {
		const { nation_id, event_id, value } = req.body;

		insert_user_report(nation_id, event_id, value);

		return res.status(200).json({ message: "Ok" });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default post_user_report;
