import db from "../db.js";
import crypto from "crypto";
import bcrypt from "bcrypt";
import { Resend } from "resend";

async function update_passwords(req, res) {
    try {
        const admins = db.prepare("SELECT id, email, username FROM admins").all();

        const results = [];

        const resend = new Resend(process.env.RESEND_KEY);

        for (const admin of admins) {
            const new_password = crypto.randomBytes(12).toString("base64");
            const hashed_password = await bcrypt.hash(new_password, 10);

            db.prepare(
                `
                UPDATE admins
                SET password_hash = ?,
                updated_at = CURRENT_TIMESTAMP
                WHERE id = ?
            `,
            ).run(hashed_password, admin.id);

            console.log(admin.username + ": " + new_password);

            results.push({
                username: admin.username,
                email: admin.email,
                status: "password set",
            });

            const { error } = await resend.emails.send({
                from: process.env.EMAIL,
                to: admin.email,
                subject: "Veckans nya lösenord",
                html: `<p>Tjena! Här kommer ert nya lösenord för veckan: <strong>${new_password}</strong></p>`,
            });

            if (error) console.log(error);
        }

        return res.status(200).json({
            message: "All passwords set",
            count: results.length,
            results,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default update_passwords;
