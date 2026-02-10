import { select_latest_queue_range } from "./queries.js";

function get_latest_queue_range(req, res) {
    try {
        // nations_id bör komma från params, användare utan konton som hämtar denna datan
        const { nation_id } = req.params;

        const data = select_latest_queue_range(nation_id);

        if (!data) throw new Error();

        return res.status(200).json({ message: "Ok", data: data });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_latest_queue_range;
