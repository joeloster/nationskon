import { select_active_nation_type } from "./queries.js";

function get_active_nation_type(req, res) {
    try {
        const { nation_id } = req.params;

        const data = select_active_nation_type(nation_id);

        if (data === false) throw new Error();

        if (data === undefined) {
            return res.status(200).json({ message: "Ok", data: false });
        }

        return res.status(200).json({ message: "Ok", data: data });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default get_active_nation_type;
