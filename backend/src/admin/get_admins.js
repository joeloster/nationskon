import db from "../db.js";

function get_admins(req, res) {
    try {
        const data = db.prepare("SELECT * FROM admins").all();

        return res.status(200).json({ message: "Admins retrieved successfully", data });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_admins;
