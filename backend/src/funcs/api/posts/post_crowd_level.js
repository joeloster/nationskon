import { insert_crowd_level } from "../queries.js";

function post_crowd_level(req, res) {
	try {
		const nation_id = req.admin.nation_id;
		const { event_id, crowd_level } = req.body;

		insert_crowd_level(nation_id, event_id, crowd_level);

		return res.status(200).json({ message: "Ok" });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default post_crowd_level;
