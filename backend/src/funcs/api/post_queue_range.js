import { insert_queue_range } from "./queries.js";

function post_queue_range(req, res) {
    try {
        // nations_id ska komma från cookies
        const { nation_id, queue_range } = req.body;

        if (!insert_queue_range(nation_id, queue_range)) throw new Error();

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default post_queue_range;
