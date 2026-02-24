function logout(req, res) {
    try {
        res.clearCookie("admin_token", {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
        });

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default logout;
