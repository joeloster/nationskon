import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config.js";
import create_rate_limit from "./create_rate_limit.js";

// Logged-in admins are exempt, but only with a valid token, not just any admin_token cookie.
function is_admin(req) {
	const token = req.cookies.admin_token;

	if (!token) return false;

	try {
		jwt.verify(token, JWT_SECRET);
		return true;
	} catch {
		return false;
	}
}

const rate_limit_public = create_rate_limit({
	per_minute: 300,
	per_hour: 1500,
	skip: is_admin,
});

export default rate_limit_public;
