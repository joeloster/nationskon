function authenticate_super_admin(req, res, next) {
    const token = req.headers["super_admin_token"];

    if (!token || token !== process.env.SUPER_ADMIN_TOKEN) {
        return res.status(403).json({ message: "You are not the man" });
    }

    next();
}

export default authenticate_super_admin;
