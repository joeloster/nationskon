import { update_active_event_comment } from "../queries.js";

function update_nation_type_comment(req, res) {
    try {
        const nation_id = req.admin.nation_id;
        const { event_id, comment } = req.body;

        update_active_event_comment(nation_id, event_id, comment);

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default update_nation_type_comment;
