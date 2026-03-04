import db from "../db.js";

function delete_nation(req, res) {
    try {
        const { id } = req.body;

        if (!id) {
            return res.status(400).json({ message: "Missing credentials" });
        }

        db.prepare("DELETE FROM nations WHERE id = ?").run(id);

        return res.status(200).json({ message: "Nation deleted successfully" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default delete_nation;
