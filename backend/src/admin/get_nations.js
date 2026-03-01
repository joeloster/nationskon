import db from "../db.js";

function get_nations(req, res) {
    try {
        const data = db.prepare("SELECT * FROM nations").all();

        return res.status(200).json({ message: "Nations retrieved successfully", data });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_nations;
