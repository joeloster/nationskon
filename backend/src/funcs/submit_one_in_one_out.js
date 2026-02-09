import { insert_one_in_one_out } from "./queries.js";

function submit_one_in_one_out(req, res) {
    try {
        // nations_id ska komma från cookies
        const { nation_id, one_in_one_out } = req.body;

        if (!insert_one_in_one_out(nation_id, one_in_one_out)) throw new Error();

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default submit_one_in_one_out;
