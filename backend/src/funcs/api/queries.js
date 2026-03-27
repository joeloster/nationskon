import db from "../../db.js";

export function insert_queue_range(nation_id, event_id, queue_range) {
	if (!nation_id || !event_id || !queue_range) throw new Error("Invalid arguments");

	db.prepare("INSERT INTO queue_updates (id, nation_id, nation_type_id, queue_range) VALUES (?, ?, ?, ?)").run(
		crypto.randomUUID(),
		nation_id,
		event_id,
		queue_range,
	);
}

export function select_latest_queue_range(nation_id, event_id) {
	if (!nation_id || !event_id) throw new Error("Invalid arguments");

	const data = db
		.prepare(
			`
            SELECT * 
            FROM queue_updates 
            WHERE nation_id = ? 
            AND nation_type_id = ? 
            AND updated_at >= datetime('now', '-8 hours') 
            ORDER BY updated_at DESC LIMIT 1`,
		)
		.get(nation_id, event_id);

	return data ?? {};
}

export function insert_one_in_one_out(nation_id, event_id, one_in_one_out) {
	if (!nation_id || !event_id || one_in_one_out === undefined) throw new Error("Invalid arguments");

	db.prepare(
		`
        INSERT INTO nation_status (id, nation_id, nation_type_id, one_in_one_out)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(nation_id, nation_type_id) DO UPDATE SET
            one_in_one_out = excluded.one_in_one_out,
            updated_at = CURRENT_TIMESTAMP  
    `,
	).run(crypto.randomUUID(), nation_id, event_id, one_in_one_out ? 1 : 0);
}

export function select_one_in_one_out(nation_id, event_id) {
	if (!nation_id || !event_id) throw new Error("Invalid arguments");

	const data = db
		.prepare(
			`
            SELECT one_in_one_out, updated_at FROM nation_status
            WHERE nation_id = ? 
            AND nation_type_id = ? 
            AND updated_at >= datetime('now', '-8 hours')
            `,
		)
		.get(nation_id, event_id);

	return data
		? { one_in_one_out: Boolean(data.one_in_one_out), updated_at: data.updated_at }
		: { one_in_one_out: false, updated_at: "" };
}

export function select_all_nations_sorted() {
	const data = db
		.prepare(
			`
            SELECT nations.* FROM nations
            LEFT JOIN nation_types
            ON nations.id = nation_types.nation_id
            AND nation_types.active = 1
            AND nation_types.updated_at >= datetime('now', '-8 hours')
            ORDER BY (nation_types.nation_id IS NOT NULL) DESC, nations.name ASC
        `,
		)
		.all();

	return data;
}

export function select_nation(nation_id) {
	if (!nation_id) throw new Error("Invalid arguments");

	const data = db.prepare("SELECT * FROM nations WHERE id = ?").get(nation_id);

	return data;
}

export function deactivate_nation_type(nation_id, event_id) {
	if (!nation_id || !event_id) throw new Error("Invalid arguments");

	db.prepare("UPDATE nation_types SET active = 0, updated_at = CURRENT_TIMESTAMP WHERE nation_id = ? AND id = ?").run(
		nation_id,
		event_id,
	);
}

export function select_active_nation_type(nation_id) {
	if (!nation_id) throw new Error("Invalid arguments");

	const data = db
		.prepare(
			"SELECT * FROM nation_types WHERE nation_id = ? AND active = 1 AND updated_at >= datetime('now', '-8 hours')",
		)
		.get(nation_id);

	return data ?? {};
}

export function set_active_nation_type(nation_id, event_id) {
	if (!nation_id || !event_id) throw new Error("Invalid arguments");

	db.prepare("UPDATE nation_types SET active = 0 WHERE nation_id = ?").run(nation_id);
	db.prepare("UPDATE nation_types SET active = 1, updated_at = CURRENT_TIMESTAMP WHERE nation_id = ? AND id = ?").run(
		nation_id,
		event_id,
	);
}

export function insert_nation_type(nation_id, type, name, open_hours) {
	if (!nation_id || !type || !name || !open_hours) throw new Error("Invalid arguments");

	const valid_types = ["club", "pub", "lunch"];

	if (!valid_types.includes(type)) throw new Error("Invalid arguments");

	db.prepare("INSERT INTO nation_types (id, nation_id, type, name, open_hours) VALUES (?, ?, ?, ?, ?)").run(
		crypto.randomUUID(),
		nation_id,
		type,
		name,
		open_hours,
	);
}

export function remove_nation_type(nation_id, event_id) {
	if (!nation_id || !event_id) throw new Error("Invalid arguments");

	db.prepare("DELETE FROM nation_types WHERE nation_id = ? AND id = ?").run(nation_id, event_id);
}

export function select_all_nation_types(nation_id) {
	if (!nation_id) throw new Error("Invalid arguments");

	const data = db.prepare("SELECT * FROM nation_types WHERE nation_id = ?").all(nation_id);

	return data;
}

export function update_active_event_comment(nation_id, event_id, comment) {
	if (!nation_id || !event_id) throw new Error("Invalid arguments");

	db.prepare(
		`
        INSERT INTO active_event_comments (id, nation_id, nation_type_id, comment)
        VALUES (?, ?, ?, ?)
        ON CONFLICT (nation_id, nation_type_id) DO UPDATE SET
            comment = excluded.comment,
            updated_at = CURRENT_TIMESTAMP
        `,
	).run(crypto.randomUUID(), nation_id, event_id, comment);
}

export function select_active_event_comment(nation_id, event_id) {
	if (!nation_id || !event_id) throw new Error("Invalid arguments");

	const data = db
		.prepare(
			`
        SELECT comment, updated_at
        FROM active_event_comments
        WHERE nation_id = ?
        AND nation_type_id = ?    
        AND updated_at >= datetime('now', '-8 hours')
    `,
		)
		.get(nation_id, event_id);

	return data ?? { comment: "", updated_at: "" };
}

export function select_admin(username) {
	if (!username) throw new Error("Invalid arguments");

	const data = db.prepare("SELECT * FROM admins WHERE username = ?").get(username);

	return data;
}

export function insert_table_availability(nation_id, event_id, availability) {
	if (!nation_id || !event_id || !availability) throw new Error("Invalid arguments");

	db.prepare("INSERT INTO table_availability (id, nation_id, nation_type_id, availability) VALUES (?, ?, ?, ?)").run(
		crypto.randomUUID(),
		nation_id,
		event_id,
		availability,
	);
}

export function select_table_availability(nation_id, event_id) {
	if (!nation_id || !event_id) throw new Error("Invalid arguments");

	const data = db
		.prepare(
			`
		SELECT availability, created_at
		FROM table_availability
		WHERE nation_id = ?
		AND nation_type_id = ?
		AND created_at >= datetime('now', '-8 hours')
		ORDER BY created_at DESC
		LIMIT 1
	`,
		)
		.get(nation_id, event_id);

	return data ?? { availability: undefined, created_at: "" };
}

export function insert_user_report(nation_id, event_id, value) {
	if (!nation_id || !event_id || !value) throw new Error("Invalid arguments");

	db.prepare("INSERT INTO user_reports (id, nation_id, nation_type_id, value) VALUES (?, ?, ?, ?)").run(
		crypto.randomUUID(),
		nation_id,
		event_id,
		value,
	);
}
