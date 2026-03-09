import bcrypt from "bcrypt";
import resend from "../resend.js";
import db from "../db.js";
import generate_password from "./scripts/generate_password.js";
import { EMAIL } from "../consts.js";
import { DEV_EMAIL } from "../consts.js";

async function update_passwords(req, res) {
    try {
        const admins = db.prepare("SELECT id, email, username FROM admins").all();

        const results = [];

        for (const admin of admins) {
            const new_password = generate_password(5);

            const response = await resend.emails.send({
                from: DEV_EMAIL,
                to: admin.email,
                subject: "Veckans nya lösenord",
                html: `<p>Tjena! Här kommer ert nya lösenord för veckan: <strong>${new_password}</strong></p>`,
            });

            if (response.error) {
                results.push({
                    id: admin.id,
                    username: admin.username,
                    email: admin.email,
                    status: false,
                    note: "password not set, requires manual fix",
                });
                continue;
            }

            const hashed_password = await bcrypt.hash(new_password, 10);

            db.prepare(
                `
                UPDATE admins
                SET password_hash = ?,
                updated_at = CURRENT_TIMESTAMP
                WHERE id = ?
            `,
            ).run(hashed_password, admin.id);

            results.push({
                id: admin.id,
                username: admin.username,
                email: admin.email,
                status: true,
                note: "new password set and customer notified",
            });
        }

        const succes_count = results.filter((r) => r.status).length;

        return res.status(200).json({
            message: "Operation done, check for any unsuccessful changes",
            success_count: succes_count,
            results,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default update_passwords;
