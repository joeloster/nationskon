import "dotenv/config";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../consts.js";

function authenticate_admin(req, res, next) {
    try {
        const token = req.cookies.admin_token;

        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const decoded = jwt.verify(token, JWT_SECRET);

        req.admin = decoded;

        next();
    } catch (error) {
        return res.status(500).json({ message: "Internal server errorsssssss" });
    }
}

export default authenticate_admin;
