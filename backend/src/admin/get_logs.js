import db from "../db.js";

function get_event_logs(req, res) {
    try {
        const { props } = req.query;

        if (!props) {
            return res.status(400).json({ message: "Missing props" });
        }

        const { table, nation_id, event_id, from, to } = JSON.parse(props);

        if (!table || !nation_id || !event_id) {
            return res.status(400).json({ message: "Invalid arguments" });
        }

        const valid_tables = ["queue_updates", "nation_status", "active_event_comments"];

        if (!valid_tables.includes(table)) {
            return res.status(400).json({ message: "Invalid table" });
        }

        const params = [nation_id, event_id];

        let query = `
            SELECT * FROM ${table}
            WHERE nation_id = ?
            AND nation_type_id = ?
        `;

        if (from) {
            query += `AND updated_at >= ?`;
            params.push(from);
        }

        if (to) {
            query += `AND updated_at <= ?`;
            params.push(to);
        }

        const data = db.prepare(query).all(...params);

        return res.status(200).json({ message: "Data retrieved successfully", data });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_event_logs;
