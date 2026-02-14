import { insert_active_nation_type } from "./queries.js";

function post_active_nation_type(req, res) {
    try {
        // nations_id ska komma från cookies
        const { nation_id, type, name, open_hours } = req.body;

        if (!insert_active_nation_type(nation_id, type, name, open_hours)) throw new Error();

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internl server error" });
    }
}

export default post_active_nation_type;
