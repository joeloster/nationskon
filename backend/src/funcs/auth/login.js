import "dotenv/config";
import jwt from "jsonwebtoken";

import { select_admin } from "../api/queries.js";
import { compare_passwords } from "./helpers.js";

async function login(req, res) {
    try {
        const { username, password } = req.body;

        const admin = select_admin(username);

        if (!password || !admin) throw new Error("Missing credentials");

        const is_match = await compare_passwords(password, admin.password_hash);

        if (!is_match) {
            return res.status(401).json({ message: "Login failed" });
        }

        const payload = {
            admin_id: admin.id,
            nation_id: admin.nation_id,
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: "1d",
        });

        res.cookie("admin_token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default login;
