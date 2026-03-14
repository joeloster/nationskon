import db from "../db.js";

function get_admins(req, res) {
	try {
		const { nation_id } = req.query;

		const params = [];
		let query = "SELECT * FROM admins";

		if (nation_id) {
			query += " WHERE nation_id = ?";
			params.push(nation_id);
		}

		const data = db.prepare(query).all(...params);

		return res.status(200).json({ message: "Admins retrieved successfully", data });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default get_admins;
