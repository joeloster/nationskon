import { deactivate_nation_type } from "./queries.js";

function update_deactivate_nation_type(req, res) {
    try {
        const nation_id = req.cookies.nation_id;
        const { event_id } = req.body;

        deactivate_nation_type(nation_id, event_id);

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default update_deactivate_nation_type;
