import { select_nation } from "./queries.js";

function get_nation(req, res) {
    try {
        const nation_id = req.cookies.nation_id;

        const data = select_nation(nation_id);

        return res.status(200).json(data);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_nation;
