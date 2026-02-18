import { remove_active_nation_type } from "./queries.js";

function delete_active_nation_type(req, res) {
    try {
        const nation_id = req.cookies.nation_id;

        if (!remove_active_nation_type(nation_id)) throw new Error();

        return res.status(200).json({ message: "Ok" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default delete_active_nation_type;
