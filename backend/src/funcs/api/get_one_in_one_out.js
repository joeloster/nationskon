import { select_one_in_one_out } from "./queries.js";

function get_one_in_one_out(req, res) {
    try {
        const { nation_id } = req.params;

        const data = select_one_in_one_out(nation_id);

        if (data === false) throw new Error();

        if (data === undefined) {
            return res.status(200).json({ message: "Ok", data: false });
        }

        return res.status(200).json({ message: "Ok", data: Boolean(data.one_in_one_out) });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_one_in_one_out;
