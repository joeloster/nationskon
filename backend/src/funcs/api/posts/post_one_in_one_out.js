import { insert_one_in_one_out } from "../queries.js";

function post_one_in_one_out(req, res) {
    try {
        const nation_id = req.admin.nation_id;

        const { one_in_one_out, event_id } = req.body;

        insert_one_in_one_out(nation_id, event_id, one_in_one_out);

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default post_one_in_one_out;
