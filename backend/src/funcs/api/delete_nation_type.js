import { remove_nation_type } from "./queries.js";

function delete_nation_type(req, res) {
    try {
        const nation_id = req.cookies.nation_id;
        const { event_id } = req.params;

        if (!remove_nation_type(nation_id, event_id)) throw new Error("heeeeeeeereeeee");

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default delete_nation_type;
