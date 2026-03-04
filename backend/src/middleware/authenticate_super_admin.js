import { SUPER_ADMIN_TOKEN } from "../consts.js";

function authenticate_super_admin(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1];

    console.log(SUPER_ADMIN_TOKEN);
    console.log("token:     " + token);

    if (!token || token !== SUPER_ADMIN_TOKEN) {
        return res.status(403).json({ message: "You are not the man" });
    }

    next();
}

export default authenticate_super_admin;
