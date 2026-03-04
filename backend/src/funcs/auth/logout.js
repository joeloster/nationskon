function logout(req, res) {
    try {
        res.clearCookie("admin_token", {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
        });

        // production
        // res.clearCookie("admin_token", {
        //     httpOnly: true,
        //     secure: true,
        //     sameSite: "strict",
        // });

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
    }
}

export default logout;
