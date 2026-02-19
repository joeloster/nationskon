import db from "../../db.js";

export function insert_queue_range(nation_id, queue_range) {
    if (!nation_id || !queue_range) throw new Error();

    db.prepare("INSERT INTO queue_updates (id, nation_id, queue_range) VALUES (?, ?, ?)").run(
        crypto.randomUUID(),
        nation_id,
        queue_range,
    );
}

export function select_latest_queue_range(nation_id) {
    if (!nation_id) throw new Error();

    const data = db
        .prepare(
            "SELECT *, datetime(updated_at, '+1 hour') as updated_at FROM queue_updates WHERE nation_id = ? AND updated_at >= datetime('now', '-12 hours') ORDER BY updated_at DESC LIMIT 3",
        )
        .all(nation_id);

    return data;
}

export function insert_one_in_one_out(nation_id, one_in_one_out) {
    if (!nation_id || one_in_one_out === undefined) throw new Error();

    db.prepare(
        `
        INSERT INTO nation_status (nation_id, one_in_one_out, updated_at)
        VALUES (?, ?, CURRENT_TIMESTAMP)
        ON CONFLICT(nation_id) DO UPDATE SET
            one_in_one_out = excluded.one_in_one_out,
            updated_at = CURRENT_TIMESTAMP  
    `,
    ).run(nation_id, one_in_one_out ? 1 : 0);
}

export function select_one_in_one_out(nation_id) {
    if (!nation_id) throw new Error();

    const data = db
        .prepare(
            "SELECT one_in_one_out FROM nation_status WHERE nation_id = ? AND updated_at >= datetime('now', '-12 hours')",
        )
        .get(nation_id);

    return data ? Boolean(data.one_in_one_out) : false;
}

export function select_all_nations() {
    const data = db
        .prepare(
            `
            SELECT nations.* FROM nations
            LEFT JOIN active_nation_type ON nations.id = active_nation_type.nation_id
            ORDER BY (active_nation_type.nation_id IS NOT NULL) DESC, nations.name ASC
        `,
        )
        .all();

    return data;
}

export function select_nation(nation_id) {
    if (!nation_id) throw new Error();

    const data = db.prepare("SELECT * FROM nations WHERE id = ?").get(nation_id);

    return data;
}

export function insert_active_nation_type(nation_id, type, name, open_hours) {
    if (!nation_id || !type || !name || !open_hours) throw new Error();

    const valid_types = ["club", "pub"];
    if (!valid_types.includes(type)) throw new Error();

    db.prepare(
        `
        INSERT INTO active_nation_type (nation_id, type, name, open_hours, updated_at)
        VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
        ON CONFLICT(nation_id) DO UPDATE SET
            type = excluded.type,
            name = excluded.name,
            open_hours = excluded.open_hours,
            updated_at = CURRENT_TIMESTAMP
    `,
    ).run(nation_id, type, name, open_hours);
}

export function remove_active_nation_type(nation_id) {
    if (!nation_id) throw new Error();

    db.prepare("DELETE FROM active_nation_type WHERE nation_id = ?").run(nation_id);
}

export function select_active_nation_type(nation_id) {
    if (!nation_id) throw new Error();

    const data = db
        .prepare("SELECT * FROM active_nation_type WHERE nation_id = ? AND updated_at >= datetime('now', '-12 hours')")
        .get(nation_id);

    return data ?? {};
}

export function insert_nation_type(nation_id, type, name, open_hours) {
    if (!nation_id || !type || !name || !open_hours) throw new Error();

    const valid_types = ["club", "pub"];

    if (!valid_types.includes(type)) throw new Error();

    db.prepare("INSERT INTO nation_types (id, nation_id, type, name, open_hours) VALUES (?, ?, ?, ?, ?)").run(
        crypto.randomUUID(),
        nation_id,
        type,
        name,
        open_hours,
    );
}

export function remove_nation_type(nation_id, event_id) {
    if (!nation_id || !event_id) throw new Error();

    db.prepare("DELETE FROM nation_types WHERE nation_id = ? AND id = ?").run(nation_id, event_id);
}

export function select_all_nation_types(nation_id) {
    if (!nation_id) throw new Error();

    const data = db.prepare("SELECT * FROM nation_types WHERE nation_id = ?").all(nation_id);

    return data;
}
