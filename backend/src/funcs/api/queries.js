import db from "../../db.js";

export function insert_queue_range(nation_id, queue_range) {
    try {
        if (!nation_id || !queue_range) return false;

        const q = db.prepare("INSERT INTO queue_updates (id, nation_id, queue_range) VALUES (?, ?, ?)");
        q.run(crypto.randomUUID(), nation_id, queue_range);

        return true;
    } catch (error) {
        return false;
    }
}

export function select_latest_queue_range(nation_id) {
    try {
        if (!nation_id) return false;

        const q = db.prepare(
            "SELECT *, datetime(updated_at, '+1 hour') as updated_at FROM queue_updates WHERE nation_id = ? ORDER BY updated_at DESC LIMIT 3",
        );
        const data = q.all(nation_id);

        return data;
    } catch (error) {
        return false;
    }
}

export function insert_one_in_one_out(nation_id, one_in_one_out) {
    try {
        if (!nation_id || one_in_one_out === undefined) return false;

        const q = db.prepare(`
            INSERT INTO nation_status (nation_id, one_in_one_out, updated_at)
            VALUES (?, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(nation_id) DO UPDATE SET
                one_in_one_out = excluded.one_in_one_out,
                updated_at = CURRENT_TIMESTAMP  
            `);

        q.run(nation_id, one_in_one_out ? 1 : 0);

        return true;
    } catch (error) {
        return false;
    }
}

export function select_one_in_one_out(nation_id) {
    try {
        if (!nation_id) return false;

        const q = db.prepare("SELECT one_in_one_out FROM nation_status WHERE nation_id = ?");
        const data = q.get(nation_id);

        return data;
    } catch (error) {
        return false;
    }
}

export function select_all_nations() {
    try {
        const data = db.prepare("SELECT * FROM nations").all();

        if (Array.isArray(data) && data.length === 0) return false;

        return data;
    } catch (error) {
        return false;
    }
}

export function select_nation(nation_id) {
    try {
        if (!nation_id) return false;

        const data = db.prepare("SELECT * FROM nations WHERE id = ?").get(nation_id);

        if (!data) return false;

        return data;
    } catch (error) {
        return false;
    }
}

export function insert_active_nation_type(nation_id, type, name, open_hours) {
    try {
        const valid_types = ["club", "pub"];

        if (!nation_id || !type || !name || !open_hours) return false;
        if (!valid_types.includes(type)) return false;

        const q = db.prepare(`
            INSERT INTO active_nation_type (nation_id, type, name, open_hours, updated_at)
            VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(nation_id) DO UPDATE SET
                type = excluded.type,
                name = excluded.name,
                open_hours = excluded.open_hours,
                updated_at = CURRENT_TIMESTAMP
        `);

        q.run(nation_id, type, name, open_hours);

        return true;
    } catch (error) {
        return false;
    }
}

export function remove_active_nation_type(nation_id) {
    try {
        if (!nation_id) return false;

        const q = db.prepare("DELETE FROM active_nation_type WHERE nation_id = ?");

        q.run(nation_id);

        return true;
    } catch (error) {
        return false;
    }
}

export function select_active_nation_type(nation_id) {
    try {
        if (!nation_id) return false;

        const q = db.prepare("SELECT * FROM active_nation_type WHERE nation_id = ?");
        const data = q.get(nation_id);

        return data;
    } catch (error) {
        return false;
    }
}

export function insert_nation_type(nation_id, type, name, open_hours) {
    try {
        if (!nation_id || !type || !name || !open_hours) return false;

        const valid_types = ["club", "pub"];

        if (!valid_types.includes(type)) return false;

        const q = db.prepare("INSERT INTO nation_types (id, nation_id, type, name, open_hours) VALUES (?, ?, ?, ?, ?)");

        q.run(crypto.randomUUID(), nation_id, type, name, open_hours);

        return true;
    } catch (error) {
        return false;
    }
}

export function remove_nation_type(nation_id, event_id) {
    try {
        if (!nation_id || !event_id) return false;

        const q = db.prepare("DELETE FROM nation_types WHERE nation_id = ? AND id = ?");

        q.run(nation_id, event_id);

        return true;
    } catch (error) {
        return false;
    }
}

export function select_all_nation_types(nation_id) {
    try {
        if (!nation_id) return false;

        const q = db.prepare("SELECT * FROM nation_types WHERE nation_id = ?");

        const data = q.all(nation_id);

        return data;
    } catch (error) {
        return false;
    }
}
