import { insert_table_availability } from "../queries.js";

function post_table_availability(req, res) {
	try {
		const nation_id = req.admin.nation_id;

		const { table_availability, event_id } = req.body;

		insert_table_availability(nation_id, event_id, table_availability);

		return res.status(200).json({ message: "Ok" });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default post_table_availability;
