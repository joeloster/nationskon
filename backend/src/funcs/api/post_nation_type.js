import { insert_nation_type } from "./queries.js";

function post_nation_type(req, res) {
    try {
        // nation_id ska komma från cookies
        const { nation_id, type, name, open_hours } = req.body;

        if (!insert_nation_type(nation_id, type, name, open_hours)) throw new Error();

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default post_nation_type;
