import "dotenv/config";
import jwt from "jsonwebtoken";

function authenticate_admin(req, res, next) {
    try {
        const token = req.cookies.admin_token;

        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.admin = decoded;

        next();
    } catch (error) {
        return res.status(500).json({ message: "Internal server errorsssssss" });
    }
}

export default authenticate_admin;
