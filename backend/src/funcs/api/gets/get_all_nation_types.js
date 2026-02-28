import { select_all_nation_types } from "../queries.js";

function get_all_nation_types(req, res) {
    try {
        const { nation_id } = req.params;

        const data = select_all_nation_types(nation_id);

        return res.status(200).json(data);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_all_nation_types;
