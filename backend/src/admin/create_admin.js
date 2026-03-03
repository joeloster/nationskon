import bcrypt from "bcrypt";
import db from "../db.js";

async function create_admin(req, res) {
    try {
        const { id, email, username, password, nation_id } = req.body;

        const password_hash = await bcrypt.hash(password, 10);

        if (!id || !email || !username || !password_hash || !nation_id) {
            return res.status(400).json({ message: "Invalid arguments" });
        }

        db.prepare(
            `
            INSERT INTO admins (id, email, username, password_hash, nation_id) VALUES (?, ?, ?, ?, ?)
        `,
        ).run(id, email, username, password_hash, nation_id);

        return res.status(200).json({ message: "Admin created successfully" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default create_admin;
