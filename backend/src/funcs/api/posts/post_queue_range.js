import { insert_queue_range } from "../queries.js";

function post_queue_range(req, res) {
    try {
        const nation_id = req.admin.nation_id;

        const { queue_range, event_id } = req.body;

        insert_queue_range(nation_id, event_id, queue_range);

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default post_queue_range;
