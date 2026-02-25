import { select_active_event_comment } from "./queries.js";

function get_active_nation_type_comment(req, res) {
    try {
        const { nation_id, event_id } = req.params;

        const data = select_active_event_comment(nation_id, event_id);

        return res.status(200).json(data);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_active_nation_type_comment;
