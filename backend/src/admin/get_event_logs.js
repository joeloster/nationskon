import db from "../db.js";

function get_event_logs(req, res) {
	try {
		const { table, nation_id, event_id, from_date, to_date, between_hours, from_time, to_time } = req.query;

		if (!table || !nation_id || !event_id) {
			return res.status(400).json({ message: "Invalid arguments" });
		}

		const valid_tables = ["queue_updates", "nation_status", "active_event_comments", "table_availability"];

		if (!valid_tables.includes(table)) {
			return res.status(400).json({ message: "Invalid table" });
		}

		const timestamp_col = table === "queue_updates" || table === "table_availability" ? "created_at" : "updated_at";

		const params = [nation_id, event_id];
		let query = `
            SELECT * FROM ${table}
            WHERE nation_id = ?
            AND nation_type_id = ?
        `;

		if (between_hours === "true") {
			if (!from_time || !to_time) {
				return res.status(400).json({ message: "Invalid arguments" });
			}

			query += `
				AND time(${timestamp_col}, '+1 hour') 
				BETWEEN ?
				AND ?
			`;
			params.push(from_time, to_time);
		} else {
			if (from_date) {
				query += ` AND datetime(${timestamp_col}, '+1 hour') >= ?`;
				params.push(from_date);
			}

			if (to_date) {
				query += ` AND datetime(${timestamp_col}, '+1 hour') <= ?`;
				params.push(to_date);
			}
		}

		const data = db.prepare(query).all(...params);

		return res.status(200).json({ message: "Data retrieved successfully", data });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default get_event_logs;
