import { select_one_in_one_out, select_latest_queue_range, select_active_event_comment } from "../queries.js";

function get_event_info(req, res) {
    try {
        const { nation_id, event_id } = req.params;

        const one_in_one_out = select_one_in_one_out(nation_id, event_id);
        const queue_range = select_latest_queue_range(nation_id, event_id);
        const comment = select_active_event_comment(nation_id, event_id);

        const data = {
            one_in_one_out,
            queue_range,
            comment,
        };

        return res.status(200).json(data);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ messeage: "Internal server error" });
    }
}

export default get_event_info;
