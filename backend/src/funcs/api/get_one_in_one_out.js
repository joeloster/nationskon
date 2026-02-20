import { select_one_in_one_out } from "./queries.js";

function get_one_in_one_out(req, res) {
    try {
        const { nation_id, event_id } = req.params;

        const data = select_one_in_one_out(nation_id, event_id);

        return res.status(200).json(data);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_one_in_one_out;
