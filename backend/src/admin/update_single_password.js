import bcrypt from "bcrypt";
import db from "../db.js";

async function update_single_password(req, res) {
    try {
        const { id, password } = req.body;

        if (!id || !password) {
            return res.status(400).json({ message: "Invalid arguments" });
        }

        const password_hash = await bcrypt.hash(password, 10);

        db.prepare(
            `
            UPDATE admins
            SET password_hash = ?,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `,
        ).run(password_hash, id);

        return res.status(200).json({ message: "Password set successfullly" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default update_single_password;
