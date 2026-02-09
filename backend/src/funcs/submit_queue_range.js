import { insert_range } from "./queries.js";

function submit_queue_range(req, res) {
    try {
        // nations_id ska komma från cookies
        const { nation_id, queue_range } = req.body;

        if (!insert_range(nation_id, queue_range)) throw Error();

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default submit_queue_range;
