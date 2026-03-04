import "dotenv/config";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { select_admin } from "../api/queries.js";
import { JWT_SECRET } from "../../consts.js";

async function login(req, res) {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Missing credentials" });
        }

        const admin = select_admin(username);

        if (!admin) {
            return res.status(401).json({ message: "Missing credentials" });
        }

        const is_match = await bcrypt.compare(password, admin.password_hash);

        if (!is_match) {
            return res.status(401).json({ message: "Login failed" });
        }

        const payload = {
            admin_id: admin.id,
            nation_id: admin.nation_id,
        };

        const token = jwt.sign(payload, JWT_SECRET, {
            expiresIn: "1d",
        });

        // res.cookie("admin_token", token, {
        //     httpOnly: true,
        //     secure: false,
        //     sameSite: "lax",
        //     maxAge: 24 * 60 * 60 * 1000,
        // });

        res.cookie("admin_token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default login;
