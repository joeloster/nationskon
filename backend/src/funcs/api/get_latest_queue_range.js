import { select_latest_queue_range } from "./queries.js";

function get_latest_queue_range(req, res) {
    try {
        const { nation_id, event_id } = req.params;

        const data = select_latest_queue_range(nation_id, event_id);

        return res.status(200).json(data);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_latest_queue_range;
