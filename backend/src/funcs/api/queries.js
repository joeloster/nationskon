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

        const q = db.prepare("SELECT * FROM queue_updates WHERE nation_id = ? ORDER BY updated_at DESC LIMIT 1");
        const data = q.get(nation_id);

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

export function select_nation(ref) {
    try {
        if (!ref) return false;

        const data = db.prepare("SELECT * FROM nations WHERE ref = ?").get(ref);

        if (!data) return false;

        return data;
    } catch (error) {
        return false;
    }
}
