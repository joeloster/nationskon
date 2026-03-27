import db from "../db.js";

function get_user_reports(req, res) {
	try {
		const { nation_id, event_id } = req.query;

		if (!nation_id && !event_id) {
			return res.status(400).json({ message: "nation_id or event_id is required" });
		}

		if (nation_id && event_id) {
			return res.status(400).json({ message: "Provide only one of nation_id or event_id" });
		}

		let data;
		if (event_id) {
			data = db.prepare("SELECT * FROM user_reports WHERE nation_type_id = ?").all(event_id);
		} else {
			data = db.prepare("SELECT * FROM user_reports WHERE nation_id = ?").all(nation_id);
		}

		return res.status(200).json({ message: "User reports retrieved successfully", data });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default get_user_reports;
