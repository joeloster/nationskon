import db from "../db.js";

function create_nation(req, res) {
    try {
        const { id, name, address, lat, long, logo_url } = req.body;

        if (!id || !name || !address || !lat || !long || !logo_url) {
            return res.status(400).json({ message: "Invalid arguments" });
        }

        db.prepare(
            `
            INSERT INTO nations (id, name, address, lat, long, logo_url) VALUES (?, ?, ?, ?, ?, ?)
        `,
        ).run(id, name, address, lat, long, logo_url);

        return res.status(200).json({ message: "Nation was created successfully" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default create_nation;
